import React, { useState } from "react";
import { profileData } from "../data/profileData.ts";
import { 
  FileText, Layout, ToggleLeft, ToggleRight, Download, Printer, 
  CheckCircle, Sparkles, AlertCircle, Copy, Check, Eye
} from "lucide-react";

export default function ResumeBuilder() {
  const [layoutType, setLayoutType] = useState<"minimalist" | "executive" | "academic">("executive");
  const [highlightSkills, setHighlightSkills] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  
  // Toggles for sections
  const [sections, setSections] = useState({
    objective: true,
    experience: true,
    skills: true,
    projects: true,
    education: true,
    certifications: true
  });

  const skillsToHighlight = ["AutoCAD", "CATIA", "ANSYS", "OEE", "Pareto", "Taikisha", "Railway", "Metalkraft"];

  const handleToggleSection = (section: keyof typeof sections) => {
    setSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleToggleHighlight = (skill: string) => {
    setHighlightSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const copyToClipboard = () => {
    const textContent = `
MOLLI ARAVIND SAI
Email: aravindsaimolli@gmail.com | Mobile: +91 7989964071
Location: Visakhapatnam, Andhra Pradesh, India

CAREER OBJECTIVE:
${profileData.objective}

EDUCATION:
${profileData.education.map(e => `• ${e.credential} | ${e.institution} | ${e.period} | ${e.metric}`).join("\n")}

TECHNICAL SKILLS:
${profileData.skills.map(s => `${s.category}: ${s.items.join(", ")}`).join("\n")}

PROFESSIONAL EXPERIENCE:
${profileData.experience.map(exp => `
• ${exp.role} | ${exp.company} | ${exp.period}
  ${exp.highlights.map(h => `  - ${h}`).join("\n")}
`).join("\n")}

PROJECTS:
${profileData.projects.map(p => `
• ${p.title}
  ${p.description}
  ${p.highlights.map(h => `  - ${h}`).join("\n")}
`).join("\n")}

CERTIFICATIONS:
${profileData.certifications.map(c => `• ${c}`).join("\n")}
    `;

    navigator.clipboard.writeText(textContent.trim()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const renderHighlightedText = (text: string) => {
    if (highlightSkills.length === 0) return text;
    
    let result: React.ReactNode[] = [text];
    
    highlightSkills.forEach(skill => {
      const regex = new RegExp(`(${skill})`, "gi");
      const nextResult: React.ReactNode[] = [];
      
      result.forEach(part => {
        if (typeof part === "string") {
          const split = part.split(regex);
          split.forEach((sub, i) => {
            if (sub.toLowerCase() === skill.toLowerCase()) {
              nextResult.push(
                <span key={`${skill}-${i}`} className="bg-yellow-200 text-yellow-900 font-semibold px-0.5 rounded transition-colors duration-200">
                  {sub}
                </span>
              );
            } else {
              nextResult.push(sub);
            }
          });
        } else {
          nextResult.push(part);
        }
      });
      result = nextResult;
    });

    return result;
  };

  return (
    <div className="w-full grid grid-cols-1 xl:grid-cols-12 gap-6">
      
      {/* Resume Configuration Panel (Left side) */}
      <div className="xl:col-span-4 bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-6 self-start xl:sticky xl:top-6">
        
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <FileText className="w-5 h-5 text-slate-800" />
          <span className="font-sans font-semibold text-base text-slate-900">ATS Resume Customizer</span>
        </div>

        {/* Layout Selector */}
        <div className="space-y-2">
          <label className="text-xs font-sans font-semibold text-gray-500 uppercase tracking-wider block">1. Selected Design Style</label>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setLayoutType("executive")}
              className={`px-3 py-2 text-xs font-sans font-medium rounded-lg border transition-all text-center flex flex-col gap-1 items-center justify-center ${
                layoutType === "executive"
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : "bg-slate-50 border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Layout className="w-3.5 h-3.5" />
              <span>Executive</span>
            </button>
            <button
              onClick={() => setLayoutType("minimalist")}
              className={`px-3 py-2 text-xs font-sans font-medium rounded-lg border transition-all text-center flex flex-col gap-1 items-center justify-center ${
                layoutType === "minimalist"
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : "bg-slate-50 border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Minimal</span>
            </button>
            <button
              onClick={() => setLayoutType("academic")}
              className={`px-3 py-2 text-xs font-sans font-medium rounded-lg border transition-all text-center flex flex-col gap-1 items-center justify-center ${
                layoutType === "academic"
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : "bg-slate-50 border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Academic</span>
            </button>
          </div>
        </div>

        {/* Toggle Sections */}
        <div className="space-y-2.5">
          <label className="text-xs font-sans font-semibold text-gray-500 uppercase tracking-wider block">2. Control Sections Visiblity</label>
          <div className="space-y-1.5 font-sans text-xs">
            {Object.keys(sections).map((key) => {
              const active = sections[key as keyof typeof sections];
              return (
                <button
                  key={key}
                  onClick={() => handleToggleSection(key as keyof typeof sections)}
                  className="w-full flex items-center justify-between p-2 rounded-lg border border-gray-100 hover:bg-gray-50 text-slate-700 transition-all text-left font-medium"
                >
                  <span className="capitalize">{key === "objective" ? "Career Objective" : key === "certifications" ? "Certifications" : key}</span>
                  {active ? (
                    <ToggleRight className="w-5 h-5 text-slate-800" />
                  ) : (
                    <ToggleLeft className="w-5 h-5 text-gray-300" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Keyword Highlighter */}
        <div className="space-y-2">
          <label className="text-xs font-sans font-semibold text-gray-500 uppercase tracking-wider block flex items-center justify-between">
            <span>3. Highlight Core Keywords</span>
            <Sparkles className="w-3.5 h-3.5 text-slate-700" />
          </label>
          <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
            Highlight technical parameters below to emphasize specific skills on his resume layout.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {skillsToHighlight.map((skill) => {
              const isHighlighted = highlightSkills.includes(skill);
              return (
                <button
                  key={skill}
                  onClick={() => handleToggleHighlight(skill)}
                  className={`px-2 py-1 rounded text-[10px] font-mono border transition-all ${
                    isHighlighted
                      ? "bg-amber-100 text-amber-900 border-amber-300 font-bold"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Panel */}
        <div className="pt-4 border-t border-gray-100 space-y-2">
          <button
            onClick={handlePrint}
            className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-sans text-xs font-medium rounded-lg flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print or Export as PDF</span>
          </button>
          
          <button
            onClick={copyToClipboard}
            className="w-full py-2 px-4 bg-white border border-gray-200 hover:border-gray-300 text-slate-700 font-sans text-xs font-medium rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" />
                <span className="text-emerald-600 font-semibold">Copied Copyable Text!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Plain Text Resume</span>
              </>
            )}
          </button>
        </div>

        <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 flex items-start gap-2 text-[10px] text-slate-500 leading-normal">
          <AlertCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <span>
            <strong>Pro Tip:</strong> Click "Print or Export as PDF," set the print layout to <strong>"Save as PDF"</strong>, ensure <strong>"Background graphics"</strong> are checked, and you will download a highly polished engineering resume.
          </span>
        </div>
      </div>

      {/* Resume Document Canvas (Right side - formatted for print output) */}
      <div className="xl:col-span-8">
        {/* Print-Ready Outer Container */}
        <div 
          id="print-resume-sheet"
          className={`bg-white border border-gray-200 rounded-xl p-6 md:p-10 shadow-sm font-sans relative overflow-hidden transition-all ${
            layoutType === "minimalist" ? "font-sans text-slate-800" :
            layoutType === "academic" ? "font-serif text-slate-950" :
            "font-sans text-slate-900"
          }`}
          style={{ minHeight: "842px" }} // Approx A4 Height aspect ratio in pixels
        >
          {/* Header Theme accents depending on style */}
          {layoutType === "executive" && (
            <div className="absolute top-0 left-0 right-0 h-2 bg-slate-900"></div>
          )}

          {/* DOCUMENT HEADER */}
          <div className="text-center space-y-2.5 pb-6 border-b border-gray-200">
            <h1 className={`font-bold tracking-tight text-slate-900 ${
              layoutType === "academic" ? "text-3xl font-serif" : "text-3xl font-sans"
            }`}>
              {profileData.name.toUpperCase()}
            </h1>
            <p className={`text-xs uppercase tracking-widest font-semibold ${
              layoutType === "executive" ? "text-slate-800 font-mono" : "text-gray-500 font-sans"
            }`}>
              {renderHighlightedText(profileData.title)}
            </p>
            
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-gray-600 font-mono pt-1">
              <span>{profileData.email}</span>
              <span className="text-gray-300">•</span>
              <span>+91 {profileData.phone}</span>
              <span className="text-gray-300">•</span>
              <span>{profileData.location}</span>
            </div>
          </div>

          <div className="space-y-6 pt-6">
            
            {/* CAREER OBJECTIVE */}
            {sections.objective && (
              <div className="space-y-2 text-justify">
                <h2 className={`text-xs uppercase font-bold tracking-widest border-b pb-1 ${
                  layoutType === "executive" ? "text-slate-900 border-slate-900" : "text-gray-500 border-gray-200"
                }`}>
                  Career Objective
                </h2>
                <p className="text-xs leading-relaxed text-slate-700">
                  {renderHighlightedText(profileData.objective)}
                </p>
              </div>
            )}

            {/* TECHNICAL SKILLS */}
            {sections.skills && (
              <div className="space-y-2">
                <h2 className={`text-xs uppercase font-bold tracking-widest border-b pb-1 ${
                  layoutType === "executive" ? "text-slate-900 border-slate-900" : "text-gray-500 border-gray-200"
                }`}>
                  Technical Skills
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                  {profileData.skills.map((skill, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <span className="font-semibold text-slate-900 block">{skill.category}</span>
                      <span className="text-slate-700 leading-normal block">
                        {renderHighlightedText(skill.items.join(", "))}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PROFESSIONAL EXPERIENCE */}
            {sections.experience && (
              <div className="space-y-4">
                <h2 className={`text-xs uppercase font-bold tracking-widest border-b pb-1 ${
                  layoutType === "executive" ? "text-slate-900 border-slate-900" : "text-gray-500 border-gray-200"
                }`}>
                  Professional Experience
                </h2>
                <div className="space-y-4">
                  {profileData.experience.map((exp, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                        <div>
                          <strong className="text-slate-900 text-sm">{exp.role}</strong>
                          <span className="text-slate-500 mx-1.5">|</span>
                          <span className="font-semibold text-slate-700">{renderHighlightedText(exp.company)}</span>
                        </div>
                        <div className="text-slate-500 font-mono text-[11px] sm:text-right">
                          <span>{exp.period}</span>
                          <span className="hidden sm:inline"> | {exp.location}</span>
                        </div>
                      </div>
                      
                      <ul className="list-disc pl-4 text-xs text-slate-700 space-y-1 leading-relaxed">
                        {exp.highlights.map((h, hIdx) => (
                          <li key={hIdx}>{renderHighlightedText(h)}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* KEY PROJECTS */}
            {sections.projects && (
              <div className="space-y-4">
                <h2 className={`text-xs uppercase font-bold tracking-widest border-b pb-1 ${
                  layoutType === "executive" ? "text-slate-900 border-slate-900" : "text-gray-500 border-gray-200"
                }`}>
                  Engineering Projects
                </h2>
                <div className="space-y-4">
                  {profileData.projects.map((proj, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs">
                        <strong className="text-slate-900 text-sm">{proj.title}</strong>
                        {proj.period && <span className="text-slate-500 font-mono text-[11px]">{proj.period}</span>}
                      </div>
                      
                      <p className="text-xs italic text-slate-600 leading-normal">
                        {proj.description}
                      </p>

                      <ul className="list-disc pl-4 text-xs text-slate-700 space-y-1 leading-relaxed">
                        {proj.highlights.map((h, hIdx) => (
                          <li key={hIdx}>{renderHighlightedText(h)}</li>
                        ))}
                      </ul>

                      <div className="pt-0.5 flex flex-wrap gap-1">
                        <span className="text-[10px] font-semibold text-slate-500 font-mono mr-1.5">Tech Matrix:</span>
                        {proj.techUsed.map((tech, tIdx) => (
                          <span key={tIdx} className="px-1.5 py-0.2 bg-slate-100 text-slate-700 border border-slate-200 font-mono text-[9px] rounded">
                            {renderHighlightedText(tech)}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* EDUCATION */}
            {sections.education && (
              <div className="space-y-3">
                <h2 className={`text-xs uppercase font-bold tracking-widest border-b pb-1 ${
                  layoutType === "executive" ? "text-slate-900 border-slate-900" : "text-gray-500 border-gray-200"
                }`}>
                  Education History
                </h2>
                <div className="space-y-3">
                  {profileData.education.map((edu, idx) => (
                    <div key={idx} className="flex justify-between items-start text-xs">
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-900">{edu.credential}</span>
                        <span className="text-slate-600 block">{edu.institution}, {edu.location}</span>
                      </div>
                      <div className="text-right font-mono text-[11px] shrink-0">
                        <span className="text-slate-900 font-bold block">{edu.metric}</span>
                        <span className="text-slate-500 block">{edu.period}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CERTIFICATIONS & ACTIVITIES */}
            {sections.certifications && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Certifications */}
                <div className="space-y-2">
                  <h3 className={`text-xs uppercase font-bold tracking-widest border-b pb-1 ${
                    layoutType === "executive" ? "text-slate-900 border-slate-900" : "text-gray-500 border-gray-200"
                  }`}>
                    Professional Credentials
                  </h3>
                  <ul className="list-disc pl-4 text-xs text-slate-700 space-y-1">
                    {profileData.certifications.map((cert, idx) => (
                      <li key={idx}>{renderHighlightedText(cert)}</li>
                    ))}
                  </ul>
                </div>

                {/* Extra Curricular */}
                <div className="space-y-2">
                  <h3 className={`text-xs uppercase font-bold tracking-widest border-b pb-1 ${
                    layoutType === "executive" ? "text-slate-900 border-slate-900" : "text-gray-500 border-gray-200"
                  }`}>
                    Activities & Recognition
                  </h3>
                  <ul className="list-disc pl-4 text-xs text-slate-700 space-y-1">
                    {profileData.activities.map((act, idx) => (
                      <li key={idx}>{renderHighlightedText(act)}</li>
                    ))}
                  </ul>
                </div>

              </div>
            )}

          </div>
        </div>
      </div>

    </div>
  );
}
