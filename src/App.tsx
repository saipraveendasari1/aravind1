import React, { useState, useEffect } from "react";
import { profileData } from "./data/profileData.ts";
import EngineeringSimulators from "./components/EngineeringSimulators.tsx";
import ResumeBuilder from "./components/ResumeBuilder.tsx";
import AICareerChat from "./components/AICareerChat.tsx";
import { 
  User, Briefcase, GraduationCap, Award, Cpu, FileText, 
  MessageSquare, Train, Activity, Mail, Phone, MapPin, 
  Linkedin, ExternalLink, Calendar, ChevronRight, Menu, X, Check,
  BookOpen, Sliders, ChevronDown, CheckCircle2, DraftingCompass
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"portfolio" | "simulators" | "resume" | "chat">("portfolio");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [greeting, setGreeting] = useState("Hello");

  // Simple reactive greeting based on time of day
  useEffect(() => {
    const hr = new Date().getHours();
    if (hr < 12) setGreeting("Good Morning");
    else if (hr < 17) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  const navItems = [
    { id: "portfolio", label: "Executive Profile", icon: User },
    { id: "simulators", label: "Engineering Dashboard", icon: Sliders },
    { id: "resume", label: "Resume Customizer", icon: FileText },
    { id: "chat", label: "AI Representative Chat", icon: MessageSquare }
  ];

  const handleNavClick = (tabId: typeof activeTab) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans text-slate-800 antialiased">
      
      {/* 1. DESKTOP SIDEBAR */}
      <aside className="hidden md:flex md:w-80 bg-slate-900 text-white shrink-0 flex-col justify-between border-r border-slate-950 h-screen sticky top-0 z-40">
        <div className="p-6 space-y-6 flex-1 overflow-y-auto">
          
          {/* Portfolio Owner Identity & Status */}
          <div className="space-y-4 text-center md:text-left pb-6 border-b border-slate-800">
            <div className="relative mx-auto md:mx-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 border border-slate-700 flex items-center justify-center shadow-lg group overflow-hidden">
              {/* Fallback Custom Geometric Drafting Initial Avatar */}
              <div className="text-center font-mono select-none">
                <span className="text-2xl font-bold tracking-tight text-white block leading-none">MAS</span>
                <span className="text-[9px] text-amber-500 font-bold block tracking-widest mt-1 uppercase">Engineer</span>
              </div>
              <div className="absolute inset-0 bg-amber-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </div>

            <div className="space-y-1">
              <h2 className="text-xl font-bold font-sans tracking-tight leading-snug">{profileData.name}</h2>
              <p className="text-xs text-slate-400 font-mono leading-relaxed">{profileData.title}</p>
            </div>

            {/* Live Active Career Banner */}
            <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-3 text-left space-y-1">
              <span className="text-[9px] font-mono font-bold text-amber-500 uppercase tracking-widest block flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Current Status
              </span>
              <p className="text-[11px] font-semibold text-slate-200">Projects GET at Taikisha India</p>
              <p className="text-[10px] text-slate-400 font-mono leading-snug">Railway Division Installation & Alignment</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="space-y-1.5">
            <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest block mb-2 px-3">Navigation Menu</span>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id as typeof activeTab)}
                  className={`w-full py-2.5 px-3.5 rounded-xl text-left flex items-center gap-3 transition-all text-xs font-medium cursor-pointer ${
                    isActive
                      ? "bg-amber-500 text-slate-950 font-semibold shadow-md border-l-4 border-amber-600"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  <Icon className={`w-4.5 h-4.5 ${isActive ? "text-slate-950" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Desktop Sidebar Contacts Footer */}
        <div className="p-6 border-t border-slate-800 space-y-3 bg-slate-950/40 text-[11px] font-mono">
          <div className="flex items-center gap-2 text-slate-300">
            <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="truncate">{profileData.email}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>+91 {profileData.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="truncate">Visakhapatnam, AP</span>
          </div>
        </div>
      </aside>

      {/* 2. MOBILE HEADER & NAVIGATION */}
      <header className="md:hidden bg-slate-900 text-white p-4 sticky top-0 z-50 flex items-center justify-between border-b border-slate-950 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700">
            <span className="text-xs font-mono font-bold text-white">MAS</span>
          </div>
          <div>
            <h1 className="font-sans font-bold text-sm tracking-tight">{profileData.name}</h1>
            <span className="text-[10px] font-mono text-amber-500 block">Taikisha Projects GET</span>
          </div>
        </div>

        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-17 bg-slate-900 text-white z-40 border-b border-slate-950 shadow-xl p-4 space-y-3">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id as typeof activeTab)}
                  className={`w-full py-2.5 px-4 rounded-xl text-left flex items-center gap-3 text-xs font-medium ${
                    isActive ? "bg-amber-500 text-slate-950" : "text-slate-300"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400 space-y-1.5">
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-slate-500" />
              <span>{profileData.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-slate-500" />
              <span>+91 {profileData.phone}</span>
            </div>
          </div>
        </div>
      )}

      {/* 3. MAIN WORKSPACE CANVAS */}
      <main className="flex-1 overflow-x-hidden flex flex-col min-h-screen">
        
        {/* Top greeting notification bar */}
        <div className="bg-white border-b border-gray-200 py-4 px-6 md:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
          <div>
            <h2 className="text-slate-900 font-sans font-bold text-lg md:text-xl flex items-center gap-1.5">
              <span>{greeting},</span> 
              <span className="text-gray-500 font-medium">welcome to my portfolio</span>
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">Exploring mechanical engineering installations, operational OEE simulations, and custom design projects.</p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Quick Contact Buttons */}
            <a 
              href={`mailto:${profileData.email}`}
              className="py-1.5 px-3 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-sans font-semibold rounded-lg flex items-center gap-1.5 transition-all"
            >
              <Mail className="w-3.5 h-3.5" /> Email
            </a>
            <a 
              href="tel:7989964071"
              className="py-1.5 px-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-sans font-semibold rounded-lg flex items-center gap-1.5 shadow-xs transition-all"
            >
              <Phone className="w-3.5 h-3.5" /> Call Me
            </a>
          </div>
        </div>

        {/* Tabs Content Router */}
        <div className="p-4 md:p-8 flex-1">
          
          {/* TAB 1: EXECUTIVE PROFILE HUB */}
          {activeTab === "portfolio" && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* Introduction Profile Card */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xs relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full blur-3xl -z-1 pointer-events-none"></div>
                <div className="absolute bottom-0 left-10 w-48 h-48 bg-amber-50 rounded-full blur-2xl -z-1 pointer-events-none"></div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                  <div className="lg:col-span-8 space-y-4">
                    <span className="text-[10px] font-mono font-extrabold text-amber-600 bg-amber-50 border border-amber-200 px-2.5 py-0.8 rounded-full uppercase tracking-wider">
                      Graduate Engineer Trainee
                    </span>
                    <h3 className="text-2xl md:text-3xl font-sans font-extrabold tracking-tight text-slate-900">
                      Hi, I'm {profileData.name}
                    </h3>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed text-justify">
                      {profileData.objective}
                    </p>
                    
                    {/* Education Fast Facts */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">B.E. Mechanical</span>
                        <span className="text-sm font-semibold text-slate-800 mt-1 block">CGPA 8.80 / 10</span>
                        <span className="text-[11px] text-slate-500">Vignan's Institute</span>
                      </div>
                      <div className="border-t sm:border-t-0 sm:border-l border-gray-100 sm:pl-4">
                        <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">Diploma Mech</span>
                        <span className="text-sm font-semibold text-slate-800 mt-1 block">88.40% Score</span>
                        <span className="text-[11px] text-slate-500">GOVT Polytechnic</span>
                      </div>
                      <div className="border-t sm:border-t-0 sm:border-l border-gray-100 sm:pl-4">
                        <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider block">Matriculation</span>
                        <span className="text-sm font-semibold text-slate-800 mt-1 block">CGPA 10 / 10</span>
                        <span className="text-[11px] text-slate-500">Chaitanya High School</span>
                      </div>
                    </div>
                  </div>

                  {/* CAD Geometry Vector Blueprint Graphic */}
                  <div className="lg:col-span-4 flex justify-center">
                    <div className="w-full max-w-[240px] aspect-square bg-slate-900 rounded-xl p-4 border border-slate-950 shadow-inner flex flex-col justify-between overflow-hidden relative">
                      
                      {/* Decorative grid lines */}
                      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]"></div>
                      
                      <div className="flex justify-between items-start z-10">
                        <span className="text-[9px] font-mono text-amber-500 uppercase tracking-wider">CAD Draft #MAS26</span>
                        <DraftingCompass className="w-4 h-4 text-slate-500" />
                      </div>

                      {/* Handcrafted animated coordinate drawing representing mechanical alignment */}
                      <div className="my-auto py-2 flex items-center justify-center relative h-28">
                        <svg className="w-full h-full text-slate-600 font-mono" viewBox="0 0 100 100">
                          {/* Outer drafting circle */}
                          <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="1" strokeDasharray="3" fill="none" className="animate-spin" style={{ animationDuration: "20s" }} />
                          {/* Alignment crosshairs */}
                          line
                          <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="0.5" />
                          <line x1="5" y1="50" x2="95" y2="50" stroke="currentColor" strokeWidth="0.5" />
                          {/* Concentric solid rings */}
                          <circle cx="50" cy="50" r="20" stroke="#f59e0b" strokeWidth="1" fill="none" />
                          <circle cx="50" cy="50" r="5" fill="#f59e0b" />
                          {/* Dimension labels */}
                          <text x="55" y="45" fill="#94a3b8" fontSize="6">R35.00</text>
                          <text x="55" y="32" fill="#f59e0b" fontSize="6">T-Fit OK</text>
                        </svg>
                      </div>

                      <div className="flex justify-between items-end z-10 font-mono text-[9px] text-slate-400">
                        <span>SYS: CATIA V5</span>
                        <span>GD&T: ISO 2768</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Career Highlights Leap Card */}
              <div className="bg-slate-900 border border-slate-950 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden shadow-md">
                <div className="absolute right-0 top-0 w-80 h-80 bg-slate-850 rounded-full blur-3xl pointer-events-none opacity-50"></div>
                
                <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-6">
                  <div className="space-y-4 max-w-2xl">
                    <span className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-widest block flex items-center gap-1.5">
                      <Train className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                      Active Career Transition Leap
                    </span>
                    <h3 className="text-xl md:text-2xl font-sans font-extrabold tracking-tight">
                      Entering Project Execution: From Metalkraft GET to Taikisha Railway GET
                    </h3>
                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed text-justify">
                      In March 2026, Aravind made an active transition from his role at <strong className="text-white font-medium">Metalkraft Ltd (Bangalore)</strong>, where he excelled at shop-floor manufacturing throughput monitoring (OEE, Pareto downtime audits, cycle studies), and joined <strong className="text-white font-medium">Taikisha Engineering India Pvt Ltd (Railway Division)</strong> as a Graduate Engineer Trainee at Kazipet, Warangal, Hyderabad.
                    </p>
                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed text-justify">
                      This career step aligns with his aspiration to coordinate complex mechanical systems installation, supervise pipeline alignments, and manage subcontractors for high-stakes railway logistics infrastructure.
                    </p>
                  </div>

                  <div className="flex flex-row lg:flex-col justify-center items-center gap-6 shrink-0 border-l border-slate-800 lg:pl-8">
                    {/* Stat box 1 */}
                    <div className="text-center">
                      <span className="text-3xl font-mono font-extrabold text-amber-500 block">MAR '26</span>
                      <span className="text-[10px] text-slate-400 font-sans block mt-1">Joined Taikisha Ltd</span>
                    </div>
                    {/* Stat box 2 */}
                    <div className="text-center border-t border-slate-800 lg:pt-4 pt-0 w-full">
                      <span className="text-3xl font-mono font-extrabold text-white block">100%</span>
                      <span className="text-[10px] text-slate-400 font-sans block mt-1">On-Site Execution Focus</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Experience Timeline (Durable Grid) */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                  <Briefcase className="w-5 h-5 text-slate-800" />
                  <span className="font-sans font-extrabold text-base text-slate-900 uppercase tracking-wider">Professional Experience Trajectory</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {profileData.experience.slice(0, 4).map((exp, idx) => (
                    <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[9px] font-mono text-gray-400 block">{exp.period}</span>
                            <h4 className="font-sans font-bold text-sm text-slate-900 mt-1 leading-snug">{exp.role}</h4>
                            <span className="text-xs font-semibold text-slate-700 block mt-0.5">{exp.company}</span>
                          </div>
                          {exp.metrics && (
                            <div className="bg-slate-50 border border-gray-100 rounded-lg px-2.5 py-1 font-mono text-[10px] text-slate-600 text-right uppercase shrink-0">
                              {exp.metrics[0].value}
                            </div>
                          )}
                        </div>
                        
                        <p className="text-xs text-gray-500 leading-normal font-mono uppercase tracking-wider pb-1.5 border-b border-gray-100">Core Accomplishments</p>
                        
                        <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                          {exp.highlights.slice(0, 3).map((item, keyIdx) => (
                            <li key={keyIdx} className="flex gap-2 items-start">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-900 mt-1.5 shrink-0"></span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {exp.metrics && (
                        <div className="pt-4 mt-4 border-t border-gray-100 flex justify-between text-[10px] font-mono text-slate-400">
                          <span>Focus: {exp.metrics[0].label}</span>
                          <span>Site: {exp.location}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Research Projects Grid (Durable Representation) */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                  <Activity className="w-5 h-5 text-slate-800" />
                  <span className="font-sans font-extrabold text-base text-slate-900 uppercase tracking-wider">Engineering Academic & Innovation Projects</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {profileData.projects.map((proj, idx) => (
                    <div key={idx} className={`bg-white border border-gray-200 rounded-xl p-5 shadow-xs ${idx === 0 ? "lg:col-span-8" : "lg:col-span-4"} flex flex-col justify-between space-y-4`}>
                      <div className="space-y-3">
                        <div className="flex justify-between items-baseline gap-2">
                          <h4 className="font-sans font-extrabold text-sm text-slate-900 leading-snug">{proj.title}</h4>
                          {proj.period && <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest shrink-0">{proj.period}</span>}
                        </div>
                        <p className="text-xs italic text-slate-500 leading-normal">{proj.description}</p>
                        
                        <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                          {proj.highlights.map((h, hIdx) => (
                            <li key={hIdx} className="flex gap-2 items-start">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-950 mt-1.5 shrink-0"></span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-gray-100 space-y-2">
                        <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">System Stack:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {proj.techUsed.map((tech, tIdx) => (
                            <span key={tIdx} className="px-2 py-0.5 bg-slate-50 border border-gray-200 text-slate-700 font-mono text-[9px] rounded-sm">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills and Certifications Double Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Left Side: Certifications Accordion List */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                    <Award className="w-5 h-5 text-slate-800" />
                    <span className="font-sans font-extrabold text-base text-slate-900 uppercase tracking-wider">Professional Credentials</span>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-3">
                    {profileData.certifications.map((cert, idx) => (
                      <div key={idx} className="flex gap-3 items-center p-2.5 hover:bg-slate-50 border border-gray-100 rounded-lg transition-all">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        <span className="font-sans text-xs font-semibold text-slate-800 leading-normal">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Side: Design Tools & Technical Domain Matrix */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
                    <Cpu className="w-5 h-5 text-slate-800" />
                    <span className="font-sans font-extrabold text-base text-slate-900 uppercase tracking-wider">Technical Capability Matrix</span>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs space-y-4">
                    {profileData.skills.map((skillGroup, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <span className="font-sans font-extrabold text-xs text-slate-900 block">{skillGroup.category}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {skillGroup.items.map((item, itemIdx) => (
                            <span key={itemIdx} className="px-2.5 py-1 bg-slate-50 border border-gray-100 rounded-lg text-xs font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-100 cursor-default transition-all">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: INTERACTIVE ENGINEERING SIMULATORS */}
          {activeTab === "simulators" && (
            <div className="animate-fadeIn">
              <EngineeringSimulators />
            </div>
          )}

          {/* TAB 3: RESUME CUSTOMIZER & PRINT HUB */}
          {activeTab === "resume" && (
            <div className="animate-fadeIn">
              <ResumeBuilder />
            </div>
          )}

          {/* TAB 4: GEMINI COGNITIVE ASSISTANT CHAT */}
          {activeTab === "chat" && (
            <div className="animate-fadeIn max-w-3xl mx-auto">
              <AICareerChat />
            </div>
          )}

        </div>

        {/* Workspace Footer */}
        <footer className="mt-auto bg-white border-t border-gray-200 py-6 px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-400">
          <div>
            <span>© 2026 Molli Aravind Sai Portfolio Dashboard. All rights reserved.</span>
          </div>
          <div className="flex gap-4">
            <span className="text-slate-500 font-bold">Graduate Mechanical Engineer GET</span>
            <span>•</span>
            <span className="text-slate-500 font-bold">Railway Division Projects Execution</span>
          </div>
        </footer>

      </main>

    </div>
  );
}
