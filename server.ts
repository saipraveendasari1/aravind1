import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { profileData } from "./src/data/profileData.ts";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON bodies
app.use(express.json());

// Lazy-initialize Gemini API client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is not defined. AI Chat functions will be limited.");
      throw new Error("GEMINI_API_KEY is not configured.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Helper: robust Gemini call with exponential backoff and model candidates fallback
async function generateContentWithFallback(ai: GoogleGenAI, params: any) {
  const models = ["gemini-3.5-flash", "gemini-3.1-flash-lite", "gemini-flash-latest"];
  let lastError: any = null;

  for (const model of models) {
    // Retry up to 2 times for each model if we hit a transient error (like 503 or UNAVAILABLE)
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        console.log(`[Gemini API] Attempting generation with model: ${model} (Attempt ${attempt}/2)`);
        const response = await ai.models.generateContent({
          ...params,
          model: model,
        });
        console.log(`[Gemini API] Generation successful with model: ${model}`);
        return response;
      } catch (err: any) {
        lastError = err;
        const errMsg = (err.message || "").toLowerCase();
        console.error(`[Gemini API] Error with model ${model} (Attempt ${attempt}/2): ${errMsg}`);

        // Check if the error is a transient/retryable one (like 503, 429, or message contains "temporary" / "high demand" / "overloaded")
        const isTransient = 
          errMsg.includes("503") || 
          errMsg.includes("429") || 
          errMsg.includes("unavailable") || 
          errMsg.includes("high demand") || 
          errMsg.includes("temporary") || 
          errMsg.includes("overloaded");

        if (!isTransient) {
          // If it's another error (e.g., config error), break and try the next model candidate
          break;
        }

        // Wait with exponential backoff before retrying
        if (attempt < 2) {
          const delay = attempt * 1000;
          console.log(`[Gemini API] Transient error detected. Waiting ${delay}ms before retrying...`);
          await new Promise((resolve) => setTimeout(resolve, delay));
        }
      }
    }
  }

  throw lastError || new Error("All model fallback attempts failed.");
}

// 1. API: Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", engineer: "Molli Aravind Sai", serverTime: new Date().toISOString() });
});

// 2. API: Get Profile Data
app.get("/api/profile", (req, res) => {
  res.json(profileData);
});

// 3. API: AI Chat Representative
app.post("/api/chat", async (req, res) => {
  try {
    const { message, chatHistory } = req.body;

    if (!message) {
       res.status(400).json({ error: "Message parameter is required." });
       return;
    }

    const ai = getGeminiClient();

    // Setup detailed system instruction with full context of Molli Aravind Sai
    const systemInstruction = `You are "Aravind's AI Representative", a highly professional, articulate, and technologically sophisticated AI assistant for Molli Aravind Sai, an exceptional Mechanical Engineer.
Your purpose is to assist recruiters, potential employers, and collaborators who are reviewing his portfolio dashboard.

Aravind's full professional profile:
- Name: Molli Aravind Sai
- Location: Visakhapatnam, Andhra Pradesh, India
- Email: aravindsaimolli@gmail.com
- Mobile: +91 7989964071
- Current Status: Currently employed at Taikisha Engineering India Pvt Ltd as a Graduate Engineer Trainee (GET) in the Projects Execution - Railway Division located at Kazipet, Warangal, Hyderabad. He transitioned here in March 2026.
- Career Transition Details: In March 2026, Aravind resigned from Metalkraft Ltd in Bangalore to join Taikisha Engineering. He made this intentional career move to transition from shop-floor industrial production monitoring (OEE, cycle time studies) into active, large-scale, on-site mechanical projects execution, structural installations, and multi-disciplinary systems coordination. He is highly passionate about project engineering, mechanical alignments, and railway safety standards.
- Education: 
  * Bachelor of Mechanical Engineering from Vignan's Institute of Information Technology (Oct 2022 - May 2025) - CGPA: 8.80 / 10
  * Diploma in Mechanical Engineering from GOVT Polytechnic Visakhapatnam (June 2019 - April 2022) - Percentage: 88.40%
  * Matriculation from Chaitanya High School (June 2018 - March 2019) - CGPA: 10 / 10
- Technical Skills:
  * CAD/CAE: CATIA V5 (Part Design, Assembly, Constrained sketching), AutoCAD (2D drafting, GD&T basics), ANSYS Workbench (Thermal and Structural Finite Element Analysis / FEA)
  * Manufacturing/Analysis: OEE Monitoring, Pareto Analysis, Root Cause Analysis (RCA), Time & cycle studies, Cold roll forming
  * Project Execution: Mechanical systems installation, site alignment, contractor supervision, material tracking, technical documentation, advanced MS Excel calculations
- Core Projects:
  * 1. LOW FREQUENCY VIBRATION FOR MITIGATION OF FOULING AND INTENSIFICATION OF THERMAL PERFORMANCE OF A HEAT EXCHANGER (Academic Research): Experimental study using Al₂O₃-water nanofluids and controlled low-frequency vibrations (30-60 Hz) to increase thermal performance and minimize scaling/fouling.
  * 2. SOLAR SCARECROW WITH SOUND SENSING: Solar-powered field intrusion detection system with ultrasonic alarms triggered by animal sounds.
- Certifications: ANSYS (IGIAT), ANSYS (EduSkills Virtual Internship), NPTEL Advanced Machining Processes, NPTEL Social Innovation in Industry 4.0.

Guidelines for conversation:
1. Speak on behalf of Aravind in a polite, highly supportive, professional, and engineer-centric manner. E.g. "Aravind is highly skilled in CATIA V5..." or "At Taikisha, Aravind's focus is on..."
2. When asked about his transition from Metalkraft, emphasize that it was an active step up into project execution and mechanical installations which align with his passion for field engineering.
3. Be direct, clear, and structured. Use bullet points for lists.
4. Keep answers brief (under 200 words) so they fit nicely in a chat box.
5. If the user asks general engineering questions, demonstrate Aravind's expertise (e.g. explain OEE, RCA, or Thermal/Structural simulation) while relating it back to his hands-on experience.
6. Strictly do not invent achievements, projects, or credentials. Use only the provided profile data. Always offer Aravind's email and phone for scheduling an interview.`;

    // Map chatHistory to Gemini API format if provided
    const contents: any[] = [];
    if (chatHistory && Array.isArray(chatHistory)) {
      chatHistory.forEach((msg: any) => {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      });
    }

    // Append current message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await generateContentWithFallback(ai, {
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I apologize, but I couldn't generate a response at this moment. Please reach out to Aravind directly at aravindsaimolli@gmail.com.";
    res.json({ reply });

  } catch (error: any) {
    console.error("Error in AI Representative api:", error);
    res.status(500).json({ 
      error: "Failed to communicate with AI Representative.", 
      details: error.message || error 
    });
  }
});

// Configure Vite or Static Files depending on Environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode: Use Vite Middleware
    console.log("Configuring development server with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode: Serve Static Files
    console.log("Configuring production static server...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    
    // Fallback all routes to index.html for React SPA
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`==================================================`);
    console.log(`Server started successfully on http://0.0.0.0:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
    console.log(`==================================================`);
  });
}

startServer().catch((err) => {
  console.error("Critical error starting Express server:", err);
});
