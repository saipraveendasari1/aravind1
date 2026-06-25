import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Activity, Sliders, RefreshCw, Gauge, BarChart3, HelpCircle, 
  Flame, Zap, Settings, Train, CheckCircle, Wrench, ShieldAlert,
  Clock, Play, ChevronRight, BarChart2
} from "lucide-react";

export default function EngineeringSimulators() {
  const [activeTab, setActiveTab] = useState<"oee" | "thermal" | "railway">("oee");

  return (
    <div className="w-full">
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 mb-6 bg-white rounded-t-xl overflow-hidden p-1 shadow-xs">
        <button
          onClick={() => setActiveTab("oee")}
          className={`flex-1 py-3 px-4 font-sans text-sm font-medium transition-all flex items-center justify-center gap-2 rounded-lg ${
            activeTab === "oee"
              ? "bg-slate-900 text-white shadow-md"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
          }`}
        >
          <Activity className="w-4 h-4" />
          <span className="hidden sm:inline">GET Production:</span> OEE & Pareto
        </button>
        <button
          onClick={() => setActiveTab("thermal")}
          className={`flex-1 py-3 px-4 font-sans text-sm font-medium transition-all flex items-center justify-center gap-2 rounded-lg ${
            activeTab === "thermal"
              ? "bg-slate-900 text-white shadow-md"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
          }`}
        >
          <Flame className="w-4 h-4" />
          <span className="hidden sm:inline">Research:</span> Vibration & Heat Exchanger
        </button>
        <button
          onClick={() => setActiveTab("railway")}
          className={`flex-1 py-3 px-4 font-sans text-sm font-medium transition-all flex items-center justify-center gap-2 rounded-lg ${
            activeTab === "railway"
              ? "bg-slate-900 text-white shadow-md"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
          }`}
        >
          <Train className="w-4 h-4" />
          <span className="hidden sm:inline">Taikisha:</span> Railway Installation
        </button>
      </div>

      {/* Simulator Canvas */}
      <div className="bg-slate-50 border border-gray-200 rounded-xl p-4 md:p-6 shadow-xs min-h-[500px]">
        <AnimatePresence mode="wait">
          {activeTab === "oee" && (
            <motion.div
              key="oee-sim"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <OeeSimulator />
            </motion.div>
          )}

          {activeTab === "thermal" && (
            <motion.div
              key="thermal-sim"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <ThermalSimulator />
            </motion.div>
          )}

          {activeTab === "railway" && (
            <motion.div
              key="railway-sim"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <RailwayProjectSimulator />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================================
   1. OEE SIMULATOR WIDGET (GET Experience at MetalKraft)
   ============================================================================ */
function OeeSimulator() {
  // Inputs
  const [shiftTime, setShiftTime] = useState(480); // minutes (8 hours)
  const [plannedDowntime, setPlannedDowntime] = useState(45); // minutes (breaks, meetings)
  const [unplannedDowntime, setUnplannedDowntime] = useState(60); // minutes (breakdowns, changeovers)
  const [targetRate, setTargetRate] = useState(12); // parts per minute (ideal cycle is 5 seconds)
  const [totalProduced, setTotalProduced] = useState(4200); // units
  const [rejects, setRejects] = useState(84); // defective units

  // Calculations
  const plannedProdTime = shiftTime - plannedDowntime;
  const runTime = plannedProdTime - unplannedDowntime;
  
  const availability = plannedProdTime > 0 ? (runTime / plannedProdTime) : 0;
  const idealProduced = runTime * targetRate;
  
  // Cap performance at 100% for realistic bounds, but allow normal calculations
  const performance = runTime > 0 ? Math.min(1.0, totalProduced / idealProduced) : 0;
  const quality = totalProduced > 0 ? ((totalProduced - rejects) / totalProduced) : 0;
  
  const oee = availability * performance * quality;

  // Custom Downtime Pareto Data based on inputs
  // Let's divide unplanned downtime into logical categories for the Pareto analysis
  const downtimeCategories = [
    { name: "Mechanical Jam", share: 0.45, color: "#ef4444" },
    { name: "Cold Roll Profile Tuning", share: 0.25, color: "#f97316" },
    { name: "Material Feed Delay", share: 0.18, color: "#eab308" },
    { name: "Operator Shift Change", share: 0.12, color: "#3b82f6" }
  ];

  const paretoData = downtimeCategories.map((cat, idx, arr) => {
    const mins = Math.round(unplannedDowntime * cat.share);
    return {
      ...cat,
      mins,
    };
  });

  // Calculate cumulative percentages for Pareto
  let cumulativeMins = 0;
  const totalMins = unplannedDowntime || 1;
  const paretoFinal = paretoData.map((d) => {
    cumulativeMins += d.mins;
    return {
      ...d,
      cumPercent: Math.round((cumulativeMins / totalMins) * 100)
    };
  });

  const getOeeColor = (val: number) => {
    if (val >= 0.85) return "text-emerald-600 bg-emerald-50 border-emerald-200"; // World Class
    if (val >= 0.70) return "text-blue-600 bg-blue-50 border-blue-200"; // High Performance
    if (val >= 0.50) return "text-amber-600 bg-amber-50 border-amber-200"; // Average
    return "text-rose-600 bg-rose-50 border-rose-200"; // Low
  };

  const formatPercent = (v: number) => `${Math.round(v * 100)}%`;

  return (
    <div className="space-y-6">
      {/* Header and Background info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-4 bg-white p-4 rounded-xl shadow-xs">
        <div>
          <h3 className="font-sans font-semibold text-lg text-slate-900 flex items-center gap-2">
            <Activity className="w-5 h-5 text-slate-800" />
            GET Manufacturing Dashboard: OEE & Downtime Pareto Analyst
          </h3>
          <p className="font-sans text-xs text-gray-500 mt-1 max-w-2xl">
            Simulate Aravind's analytical workflow at <span className="font-medium">Metalkraft Ltd</span>. Adjust production logs to calculate Overall Equipment Effectiveness and generate a live Downtime Pareto Curve to support Root Cause Analysis (RCA).
          </p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => {
              setShiftTime(480);
              setPlannedDowntime(30);
              setUnplannedDowntime(35);
              setTargetRate(12);
              setTotalProduced(5100);
              setRejects(35);
            }}
            className="px-3 py-1.5 border border-slate-200 hover:border-slate-300 text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset (Optimal)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sliders Area (Inputs) */}
        <div className="lg:col-span-5 bg-white p-5 rounded-xl border border-gray-200 shadow-xs space-y-5">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
            <Sliders className="w-4 h-4 text-slate-600" />
            <span className="font-sans font-medium text-sm text-slate-800">Operational Log Inputs</span>
          </div>

          {/* Shift Time Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-gray-600">Total Shift Time (Mins)</span>
              <span className="text-slate-900 font-semibold">{shiftTime} min ({Math.round(shiftTime/60)} hrs)</span>
            </div>
            <input 
              type="range" min="240" max="720" step="30" value={shiftTime}
              onChange={(e) => setShiftTime(Number(e.target.value))}
              className="w-full accent-slate-900 cursor-pointer h-1.5 bg-gray-200 rounded-lg"
            />
          </div>

          {/* Planned Downtime Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-gray-600">Planned Downtime (Breaks/Prep)</span>
              <span className="text-slate-900 font-semibold">{plannedDowntime} min</span>
            </div>
            <input 
              type="range" min="10" max="120" step="5" value={plannedDowntime}
              onChange={(e) => setPlannedDowntime(Number(e.target.value))}
              className="w-full accent-slate-900 cursor-pointer h-1.5 bg-gray-200 rounded-lg"
            />
          </div>

          {/* Unplanned Downtime Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-rose-600 flex items-center gap-1"><Wrench className="w-3 h-3"/> Unplanned Downtime (Breakdowns)</span>
              <span className="text-rose-700 font-bold">{unplannedDowntime} min</span>
            </div>
            <input 
              type="range" min="0" max="240" step="5" value={unplannedDowntime}
              onChange={(e) => {
                const val = Number(e.target.value);
                setUnplannedDowntime(val);
                // Dynamically adjust produced parts to match downtime realistically
                const activeMins = shiftTime - plannedDowntime - val;
                const estimatedParts = Math.max(0, Math.round(activeMins * targetRate * 0.90));
                setTotalProduced(estimatedParts);
                setRejects(Math.round(estimatedParts * 0.018));
              }}
              className="w-full accent-rose-500 cursor-pointer h-1.5 bg-gray-200 rounded-lg"
            />
          </div>

          {/* Ideal Run Rate */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-gray-600">Ideal Machine Speed (Parts/Min)</span>
              <span className="text-slate-900 font-semibold">{targetRate} ppm (cycle: {Math.round(60/targetRate)}s)</span>
            </div>
            <input 
              type="range" min="5" max="30" step="1" value={targetRate}
              onChange={(e) => {
                const tr = Number(e.target.value);
                setTargetRate(tr);
                setTotalProduced(Math.round(runTime * tr * 0.9));
              }}
              className="w-full accent-slate-900 cursor-pointer h-1.5 bg-gray-200 rounded-lg"
            />
          </div>

          {/* Total Produced Parts Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-gray-600">Total Profile Length (Formed Units)</span>
              <span className="text-slate-900 font-semibold">{totalProduced} units</span>
            </div>
            <input 
              type="range" min="500" max="15000" step="100" value={totalProduced}
              onChange={(e) => {
                const val = Number(e.target.value);
                setTotalProduced(val);
                if (rejects > val) setRejects(Math.round(val * 0.02));
              }}
              className="w-full accent-slate-900 cursor-pointer h-1.5 bg-gray-200 rounded-lg"
            />
          </div>

          {/* Rejects Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-amber-600 flex items-center gap-1"><ShieldAlert className="w-3 h-3"/> Dimensional Rejects (Tolerance fail)</span>
              <span className="text-amber-700 font-semibold">{rejects} units ({totalProduced > 0 ? ((rejects/totalProduced)*100).toFixed(1) : 0}%)</span>
            </div>
            <input 
              type="range" min="0" max={Math.max(100, Math.round(totalProduced * 0.15))} step="1" value={rejects}
              onChange={(e) => setRejects(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-gray-200 rounded-lg"
            />
          </div>
        </div>

        {/* Results & Pareto Dashboard Area */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Main OEE Output Card */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-1.5">
                <Gauge className="w-4 h-4 text-slate-800" />
                <span className="font-sans font-medium text-sm text-slate-800">OEE Performance metrics</span>
              </div>
              <div className={`px-2.5 py-0.5 rounded-full text-xs font-sans font-medium border ${getOeeColor(oee)}`}>
                {oee >= 0.85 ? "World Class (85%+)" : oee >= 0.75 ? "Excellent" : oee >= 0.60 ? "Average" : "Needs Improvement"}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-4 items-center">
              {/* Radial gauge (Interactive SVG) */}
              <div className="md:col-span-5 flex flex-col items-center justify-center">
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    {/* Background circle */}
                    <circle cx="72" cy="72" r="58" stroke="#f1f5f9" strokeWidth="12" fill="transparent" />
                    {/* Active gauge */}
                    <circle 
                      cx="72" 
                      cy="72" 
                      r="58" 
                      stroke={oee >= 0.85 ? "#10b981" : oee >= 0.70 ? "#3b82f6" : oee >= 0.50 ? "#f59e0b" : "#ef4444"} 
                      strokeWidth="12" 
                      fill="transparent" 
                      strokeDasharray={2 * Math.PI * 58}
                      strokeDashoffset={(2 * Math.PI * 58) * (1 - oee)}
                      strokeLinecap="round"
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-3xl font-mono font-bold text-slate-900 block leading-none">
                      {Math.round(oee * 100)}%
                    </span>
                    <span className="text-[10px] font-sans font-semibold text-gray-500 tracking-wider uppercase mt-1 block">
                      Overall OEE
                    </span>
                  </div>
                </div>
              </div>

              {/* Six Big Loss Factors & Components */}
              <div className="md:col-span-7 space-y-3.5">
                {/* Availability Component */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500 font-sans">Availability (Downtime Loss)</span>
                    <span className="font-mono font-bold text-slate-800">{formatPercent(availability)}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div 
                      className="bg-slate-700 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${availability * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                    <span>Act: {runTime} mins</span>
                    <span>Plan: {plannedProdTime} mins</span>
                  </div>
                </div>

                {/* Performance Component */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500 font-sans">Performance (Speed Loss)</span>
                    <span className="font-mono font-bold text-slate-800">{formatPercent(performance)}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div 
                      className="bg-sky-600 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${performance * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                    <span>Target: {idealProduced} units</span>
                    <span>Actual: {totalProduced} units</span>
                  </div>
                </div>

                {/* Quality Component */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500 font-sans">Quality (Defect Loss)</span>
                    <span className="font-mono font-bold text-slate-800">{formatPercent(quality)}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div 
                      className="bg-emerald-600 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${quality * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                    <span>Good: {totalProduced - rejects} units</span>
                    <span>Rejects: {rejects} units</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pareto Chart & Root Cause Analysis Log */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs flex-1 flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <div className="flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-slate-800" />
                <span className="font-sans font-medium text-sm text-slate-800">Downtime Root Cause Analysis (Pareto 80/20 Rule)</span>
              </div>
              <span className="text-[10px] font-mono text-gray-500">Total Unplanned: {unplannedDowntime} mins</span>
            </div>

            {unplannedDowntime === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-slate-50 border border-dashed border-gray-200 rounded-lg">
                <CheckCircle className="w-8 h-8 text-emerald-500 mb-2" />
                <span className="font-sans text-sm font-medium text-slate-700">Perfect Runtime Achieved!</span>
                <span className="font-sans text-xs text-gray-400 mt-1">Zero unplanned downtime log recorded in this shift. No Pareto losses to analyze.</span>
              </div>
            ) : (
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                {/* Visual Custom Pareto SVG Bars with cumulative line overlay */}
                <div className="relative h-44 border-b border-l border-gray-200 px-4 pt-4">
                  {/* Grid Lines */}
                  <div className="absolute inset-y-0 left-0 right-0 flex flex-col justify-between pointer-events-none text-[9px] font-mono text-gray-300">
                    <div className="border-t border-gray-100 w-full pt-1 text-right pr-1">100%</div>
                    <div className="border-t border-gray-100 w-full pt-1 text-right pr-1">75%</div>
                    <div className="border-t border-gray-100 w-full pt-1 text-right pr-1">50%</div>
                    <div className="border-t border-gray-100 w-full pt-1 text-right pr-1">25%</div>
                    <div className="w-full"></div>
                  </div>

                  <div className="relative h-full w-full flex items-end justify-between gap-4 z-10">
                    {paretoFinal.map((cat, idx) => {
                      // Max downtime is unplannedDowntime
                      const barHeight = (cat.mins / unplannedDowntime) * 80; // percent of container
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center group relative">
                          {/* Tooltip */}
                          <div className="absolute bottom-full mb-1 bg-slate-900 text-white text-[9px] font-mono px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none whitespace-nowrap">
                            {cat.name}: {cat.mins} min ({Math.round(cat.mins/unplannedDowntime*100)}%) | Cumulative: {cat.cumPercent}%
                          </div>

                          {/* Pareto Bar */}
                          <div 
                            className="w-full rounded-t transition-all duration-500 shadow-sm"
                            style={{ 
                              height: `${barHeight}%`, 
                              backgroundColor: cat.color,
                              opacity: 0.85
                            }}
                          ></div>
                          
                          {/* Pareto Cumulative Node marker (Representing line) */}
                          <div 
                            className="absolute bg-slate-950 border-2 border-white w-2.5 h-2.5 rounded-full z-20 shadow-md transition-all duration-500"
                            style={{ 
                              bottom: `${cat.cumPercent * 0.8}%`, 
                              left: "calc(50% - 5px)" 
                            }}
                          ></div>

                          {/* Label truncated */}
                          <span className="text-[9px] font-sans text-gray-500 text-center mt-2 h-6 leading-tight select-none truncate w-full">
                            {cat.name.split(" ")[0]}..
                          </span>
                        </div>
                      );
                    })}

                    {/* SVG Canvas to render the actual Pareto cumulative line overlay */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-15">
                      <path
                        d={paretoFinal.map((cat, idx, arr) => {
                          const x = (idx / (arr.length - 1 || 1)) * 90 + 5; // offset percent
                          const y = 100 - (cat.cumPercent * 0.8); // coordinate mapped
                          return `${idx === 0 ? "M" : "L"} ${x}% ${y}%`;
                        }).join(" ")}
                        fill="none"
                        stroke="#0f172a"
                        strokeWidth="2"
                        strokeDasharray="4"
                      />
                    </svg>
                  </div>
                </div>

                {/* Legend list explaining the 80/20 downtime focus */}
                <div className="bg-slate-50 border border-gray-100 rounded-lg p-3 grid grid-cols-2 gap-3 text-xs">
                  {paretoFinal.slice(0, 2).map((cat, idx) => (
                    <div key={idx} className="flex gap-2 items-start">
                      <span className="w-2.5 h-2.5 rounded-full mt-0.5" style={{ backgroundColor: cat.color }}></span>
                      <div>
                        <span className="font-sans font-semibold text-slate-800 text-[11px] block">{cat.name}</span>
                        <span className="font-mono text-[10px] text-slate-500 block">Downtime: {cat.mins}m ({Math.round(cat.mins/unplannedDowntime*100)}%)</span>
                        <span className="font-sans text-[9px] text-rose-500 block font-medium">Critical Loss Factor {idx+1}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   2. THERMAL SIMULATOR WIDGET (Heat Exchanger academic research)
   ============================================================================ */
function ThermalSimulator() {
  const [nanofluidConc, setNanofluidConc] = useState(0.8); // 0% to 2.0% Al2O3-water
  const [vibrationFreq, setVibrationFreq] = useState(40); // 0 Hz to 60 Hz
  const [isVibrating, setIsVibrating] = useState(false);

  // Trigger continuous vibration animation states when freq > 0
  useEffect(() => {
    if (vibrationFreq > 0) {
      setIsVibrating(true);
    } else {
      setIsVibrating(false);
    }
  }, [vibrationFreq]);

  // Calculations:
  // Base Heat Transfer coefficient for pure static water is 1200 W/m²K.
  // Nanofluid concentration adds linear thermal conductivity enhancement: e.g., +15% per 1% concentration
  // Low-frequency vibration disrupts the boundary thermal/velocity layer.
  // Effective enhancement peaks between 40-50 Hz (resonant frequency of tube bundle) and stabilizes.
  
  const baseH = 1200;
  
  // Nanofluid factor (Up to +25% at 2.0%)
  const nanofluidFactor = 1 + (nanofluidConc * 0.125);
  
  // Vibration enhancement factor (Maximum peak at ~45Hz, up to +45% enhancement)
  let vibrationFactor = 0;
  if (vibrationFreq > 0) {
    // Resonant Gaussian curve centered at 45Hz
    const diff = vibrationFreq - 45;
    vibrationFactor = 0.45 * Math.exp(-Math.pow(diff, 2) / 400); 
    // also add a small baseline turbulent flow contribution
    vibrationFactor += (vibrationFreq / 60) * 0.10;
  }
  
  const h_eff = Math.round(baseH * nanofluidFactor * (1 + vibrationFactor));
  
  // Fouling mitigation factor: Vibration shears scaling off tube walls.
  // Scaling reduction starts at 0% at 0Hz and curves up asymptotically to ~78% at 60Hz.
  const foulingMitigation = vibrationFreq === 0 ? 0 : Math.round(80 * (1 - Math.exp(-vibrationFreq / 18)));

  // Heat Exchanger Thermal Efficiency Score (joint metric out of 100)
  const thermalEfficiency = Math.min(100, Math.round(55 + (nanofluidConc * 12) + (vibrationFreq * 0.5)));

  return (
    <div className="space-y-6">
      {/* Header and Background info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-4 bg-white p-4 rounded-xl shadow-xs">
        <div>
          <h3 className="font-sans font-semibold text-lg text-slate-900 flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500" />
            Nanofluid Heat Exchanger: Active Vibration & Fouling Simulator
          </h3>
          <p className="font-sans text-xs text-gray-500 mt-1 max-w-2xl">
            Simulate Aravind's breakthrough mechanical research. Tune the Al₂O₃ nanofluid concentration and apply low-frequency excitation (30-60 Hz) to actively shear fouling and accelerate thermal convection.
          </p>
        </div>
        <div>
          <button 
            onClick={() => {
              setNanofluidConc(1.5);
              setVibrationFreq(48);
            }}
            className="px-3 py-1.5 border border-slate-200 hover:border-slate-300 text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 text-amber-500" /> Active Resonance
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Control Sliders */}
        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-gray-200 shadow-xs space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
            <Sliders className="w-4 h-4 text-slate-600" />
            <span className="font-sans font-medium text-sm text-slate-800">Parameters Control</span>
          </div>

          {/* Nanofluid Slider */}
          <div className="space-y-3">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-800 font-medium">Al₂O₃ Nanofluid Conc. (%)</span>
              <span className="text-blue-600 font-bold">{nanofluidConc.toFixed(1)}% Vol</span>
            </div>
            <input 
              type="range" min="0" max="2.0" step="0.2" value={nanofluidConc}
              onChange={(e) => setNanofluidConc(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer h-1.5 bg-gray-200 rounded-lg"
            />
            <p className="text-[10px] text-gray-500 leading-normal">
              Suspended Al₂O₃ ceramic nanoparticles enrich thermal conductivity, raising baseline heat transport properties.
            </p>
          </div>

          {/* Low Frequency Vibration Slider */}
          <div className="space-y-3">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-800 font-medium flex items-center gap-1">Vibration Frequency (Hz)</span>
              <span className="text-amber-600 font-bold">{vibrationFreq} Hz</span>
            </div>
            <input 
              type="range" min="0" max="60" step="2" value={vibrationFreq}
              onChange={(e) => setVibrationFreq(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-gray-200 rounded-lg"
            />
            <div className="flex justify-between text-[9px] font-mono text-gray-400">
              <span>0Hz (Static)</span>
              <span>30Hz (Acoustic)</span>
              <span className="text-amber-500 font-semibold">Resonance (45Hz)</span>
              <span>60Hz (Limit)</span>
            </div>
            <p className="text-[10px] text-gray-500 leading-normal">
              Controlled low-frequency vibrations generate high mechanical shear, disrupting thermal boundaries and preventing mineral scale adhesion.
            </p>
          </div>
        </div>

        {/* Dynamic Heat Exchanger Tube Visualizer & Heatmap */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs flex-1 flex flex-col justify-between">
            <span className="font-sans font-medium text-xs text-gray-500 uppercase tracking-wider block mb-3">
              Heat Exchanger Core - Fluid Dynamics (Vibrational Shear)
            </span>

            {/* Simulated 2D animation panel of tube bundle fluid flow */}
            <div className="relative bg-slate-900 rounded-lg h-36 border border-slate-950 overflow-hidden flex items-center justify-center p-4">
              {/* Core Exchanger Tubes drawing */}
              <div 
                className={`relative w-full h-10 bg-slate-800 border-y-4 border-slate-600 flex items-center justify-between px-10 transition-transform ${
                  isVibrating ? "animate-bounce" : ""
                }`}
                style={{ 
                  animationDuration: vibrationFreq > 0 ? `${1 / vibrationFreq}s` : "0s",
                  transform: isVibrating ? `translateY(${Math.sin(vibrationFreq) * 1.5}px)` : "none"
                }}
              >
                {/* Fluid temperature gradient representation */}
                <div 
                  className="absolute inset-0 opacity-80"
                  style={{
                    background: `linear-gradient(to right, #3b82f6 ${10 + (100 - thermalEfficiency)*0.5}%, #ef4444 ${thermalEfficiency}%)`
                  }}
                ></div>

                {/* Tubes inner line */}
                <div className="absolute left-0 right-0 h-1.5 bg-white opacity-20 top-2"></div>
                <div className="absolute left-0 right-0 h-1.5 bg-white opacity-20 bottom-2"></div>

                {/* Nanoparticles flow simulation inside pipe */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
                  {Array.from({ length: Math.round(nanofluidConc * 20 + 5) }).map((_, i) => (
                    <span 
                      key={i} 
                      className="absolute w-1.5 h-1.5 rounded-full bg-slate-100 border border-blue-400 opacity-70 animate-ping"
                      style={{
                        left: `${(i * 123456) % 100}%`,
                        top: `${(i * 654321) % 60 + 20}%`,
                        animationDuration: `${0.8 + ((i % 5) * 0.3)}s`
                      }}
                    />
                  ))}
                </div>

                {/* Scaling / Fouling layer adhering to walls (fades as vibration increases) */}
                <div 
                  className="absolute top-0 left-12 right-12 h-1 bg-yellow-100 opacity-60 rounded-full transition-all duration-500"
                  style={{ transform: `scaleY(${Math.max(0.1, 1 - foulingMitigation/100)})` }}
                ></div>
                <div 
                  className="absolute bottom-0 left-12 right-12 h-1 bg-yellow-100 opacity-60 rounded-full transition-all duration-500"
                  style={{ transform: `scaleY(${Math.max(0.1, 1 - foulingMitigation/100)})` }}
                ></div>

                <div className="z-10 text-white font-mono text-[10px] bg-slate-950/60 px-2 py-0.5 rounded backdrop-blur-xs">
                  {isVibrating ? `Active: ${vibrationFreq}Hz Harmonic` : "Static Thermal Flow"}
                </div>
              </div>

              {/* Inflow/Outflow Indicators */}
              <div className="absolute left-1.5 text-[9px] font-mono text-blue-400 font-bold flex items-center gap-1">Inflow (Cold/Nano) <ChevronRight className="w-3 h-3"/></div>
              <div className="absolute right-1.5 text-[9px] font-mono text-rose-400 font-bold flex items-center gap-1"><ChevronRight className="w-3 h-3"/> Outflow (Hot Fluid)</div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              {/* Metric 1 */}
              <div className="bg-slate-50 border border-gray-100 rounded-lg p-3.5 text-center">
                <span className="text-[10px] font-sans font-semibold text-gray-500 tracking-wider uppercase block">Heat Transfer Coeff (h)</span>
                <span className="text-xl font-mono font-extrabold text-slate-900 mt-1 block">
                  {h_eff} <span className="text-xs font-sans font-medium text-gray-400">W/m²K</span>
                </span>
                <span className="text-[9px] font-mono text-emerald-600 block mt-1 font-semibold">
                  +{Math.round((h_eff/1200 - 1)*100)}% Heat Transfer Gain
                </span>
              </div>

              {/* Metric 2 */}
              <div className="bg-slate-50 border border-gray-100 rounded-lg p-3.5 text-center">
                <span className="text-[10px] font-sans font-semibold text-gray-500 tracking-wider uppercase block">Fouling Mitigation</span>
                <span className="text-xl font-mono font-extrabold text-slate-900 mt-1 block">
                  {foulingMitigation}%
                </span>
                <div className="flex justify-center mt-1.5">
                  <span className={`px-2 py-0.2 rounded-full text-[9px] font-sans font-semibold tracking-wide uppercase ${
                    foulingMitigation >= 60 ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                    foulingMitigation >= 30 ? "bg-amber-50 text-amber-700 border border-amber-200" :
                    "bg-rose-50 text-rose-700 border border-rose-200"
                  }`}>
                    {foulingMitigation >= 60 ? "High Scaling Arrest" : foulingMitigation >= 30 ? "Moderate" : "No Mitigation"}
                  </span>
                </div>
              </div>

              {/* Metric 3 */}
              <div className="bg-slate-50 border border-gray-100 rounded-lg p-3.5 text-center">
                <span className="text-[10px] font-sans font-semibold text-gray-500 tracking-wider uppercase block">Overall Exchanger Efficiency</span>
                <span className="text-xl font-mono font-extrabold text-slate-900 mt-1 block">
                  {thermalEfficiency}%
                </span>
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                  <div className="bg-slate-800 h-1.5 rounded-full" style={{ width: `${thermalEfficiency}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   3. TAIKISHA RAILWAY DIVISION PROJECT COORDINATOR WIDGET
   ============================================================================ */
interface InstallationTask {
  id: string;
  name: string;
  category: "civil" | "assembly" | "alignment" | "safety";
  progress: number;
  durationDays: number;
  assignedTo: string;
  status: "idle" | "running" | "completed";
}

function RailwayProjectSimulator() {
  const [tasks, setTasks] = useState<InstallationTask[]>([
    { id: "t1", name: "On-site Steel Frame Anchor Verification & Alignment", category: "civil", progress: 100, durationDays: 4, assignedTo: "Aravind (GET) + Subcontractor", status: "completed" },
    { id: "t2", name: "Heavy Mechanical Subsystem Assembly & Lifting", category: "assembly", progress: 85, durationDays: 8, assignedTo: "Aravind (GET) + Crane Operator", status: "running" },
    { id: "t3", name: "High-Tolerance Hydraulic Jack Lines Positioning & Alignment", category: "alignment", progress: 40, durationDays: 5, assignedTo: "Aravind (GET) + Hyd Spec", status: "running" },
    { id: "t4", name: "Pressure Testing & Lubrication Loop Piping Alignment Check", category: "safety", progress: 0, durationDays: 3, assignedTo: "Railway Division Inspector", status: "idle" },
    { id: "t5", name: "Final Rail Commissioning Clearance Audit", category: "safety", progress: 0, durationDays: 2, assignedTo: "Project Execution Manager", status: "idle" }
  ]);

  const [simDate, setSimDate] = useState("Phase 1 - Structural Mounting");

  const incrementProgress = (id: string) => {
    setTasks(prevTasks => 
      prevTasks.map(task => {
        if (task.id === id) {
          const nextProgress = Math.min(100, task.progress + 15);
          const nextStatus = nextProgress === 100 ? "completed" : "running";
          return { ...task, progress: nextProgress, status: nextStatus };
        }
        return task;
      })
    );
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case "civil": return "bg-slate-100 text-slate-800 border-slate-200";
      case "assembly": return "bg-blue-50 text-blue-800 border-blue-200";
      case "alignment": return "bg-amber-50 text-amber-800 border-amber-200";
      case "safety": return "bg-emerald-50 text-emerald-800 border-emerald-200";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed": return <span className="text-emerald-600 font-semibold text-xs flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> Completed</span>;
      case "running": return <span className="text-blue-600 font-semibold text-xs flex items-center gap-1 animate-pulse"><Clock className="w-3.5 h-3.5" /> In Progress</span>;
      default: return <span className="text-gray-400 text-xs flex items-center gap-1"><Play className="w-3.5 h-3.5" /> Scheduled</span>;
    }
  };

  const completedCount = tasks.filter(t => t.progress === 100).length;
  const totalPercent = Math.round(tasks.reduce((acc, t) => acc + t.progress, 0) / tasks.length);

  return (
    <div className="space-y-6">
      {/* Header and Background info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-4 bg-white p-4 rounded-xl shadow-xs">
        <div>
          <h3 className="font-sans font-semibold text-lg text-slate-900 flex items-center gap-2">
            <Train className="w-5 h-5 text-slate-800" />
            Taikisha Projects Execution: Railway Division Coordinator
          </h3>
          <p className="font-sans text-xs text-gray-500 mt-1 max-w-2xl">
            Track Aravind's current active role at <span className="font-medium">Taikisha Engineering India Pvt Ltd</span>. Manage site execution schedules, allocate machinery contractors, and monitor heavy mechanical alignment checks.
          </p>
        </div>
        <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg font-mono text-xs text-slate-700">
          <Activity className="w-3.5 h-3.5 animate-pulse text-emerald-600" />
          Site: Kazipet (Warangal)
        </div>
      </div>

      {/* Progress & Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Total Progress */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
          <span className="text-[10px] font-sans font-semibold text-gray-500 uppercase tracking-wider block">Railway Division GET Role</span>
          <span className="text-xl font-mono font-bold text-slate-900 block mt-1">Project Coordinator</span>
          <span className="text-xs text-gray-400 mt-1 block">Mechanical System Assembly</span>
        </div>

        {/* Task Completion */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
          <span className="text-[10px] font-sans font-semibold text-gray-500 uppercase tracking-wider block">Task Milestone Progress</span>
          <span className="text-xl font-mono font-bold text-slate-900 block mt-1">{completedCount} / {tasks.length} Completed</span>
          <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2 overflow-hidden">
            <div className="bg-slate-800 h-1.5 rounded-full" style={{ width: `${totalPercent}%` }}></div>
          </div>
        </div>

        {/* Primary Machinery Tracked */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
          <span className="text-[10px] font-sans font-semibold text-gray-500 uppercase tracking-wider block">Equipment & Standards</span>
          <span className="text-base font-mono font-bold text-slate-800 block mt-1.5">Alignment Jacks & Crane Rigs</span>
          <span className="text-xs text-emerald-600 font-sans mt-1 block font-medium">Compliance: UIC Standard 860</span>
        </div>

        {/* Current Active Stage */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
          <span className="text-[10px] font-sans font-semibold text-gray-500 uppercase tracking-wider block">Current Project Phase</span>
          <span className="text-sm font-sans font-semibold text-slate-900 block mt-1">Installation & Pipeline Alignment</span>
          <span className="text-xs text-sky-600 mt-1 font-mono block">GET Supervision Station</span>
        </div>
      </div>

      {/* Gantt & Interactive Site Task Controller */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-gray-200 flex justify-between items-center">
          <span className="font-sans font-semibold text-sm text-slate-800">Mechanical Systems Installation Schedule Tracker</span>
          <span className="font-mono text-xs text-gray-500">Execution Phase: March 2026 – June 2026</span>
        </div>

        <div className="divide-y divide-gray-100 font-sans">
          {tasks.map((task, idx) => (
            <div key={task.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-mono font-medium tracking-wide border rounded px-1.5 py-0.2 uppercase ${getCategoryColor(task.category)}`}>
                    {task.category}
                  </span>
                  <h4 className="font-semibold text-sm text-slate-900">{task.name}</h4>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 font-mono">
                  <span>Owner: <strong className="text-slate-700 font-medium">{task.assignedTo}</strong></span>
                  <span>Duration: <strong className="text-slate-700 font-medium">{task.durationDays} Days</strong></span>
                </div>
              </div>

              {/* Progress Bar & Actions */}
              <div className="flex items-center gap-6 min-w-[280px] justify-between">
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between text-[10px] font-mono">
                    <span>Installation Progress</span>
                    <span className="font-bold">{task.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        task.progress === 100 ? "bg-emerald-500" : "bg-slate-700"
                      }`}
                      style={{ width: `${task.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {getStatusBadge(task.status)}
                  {task.progress < 100 && (
                    <button
                      onClick={() => incrementProgress(task.id)}
                      className="p-1 text-slate-700 border border-slate-200 hover:border-slate-400 bg-white hover:bg-slate-50 rounded-lg transition-all"
                      title="Simulate Daily Progress Audit"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
