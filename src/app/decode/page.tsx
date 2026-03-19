"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, BookOpen, RefreshCw, Save, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { canDecodeToday, saveDream, type DreamResult } from "@/lib/store";
const moods = [{v:"anxious",e:"😰"},{v:"peaceful",e:"😊"},{v:"scary",e:"😨"},{v:"confusing",e:"🤔"},{v:"beautiful",e:"😍"},{v:"bizarre",e:"🤪"},{v:"sad",e:"😢"},{v:"exciting",e:"⚡"}];
type Phase="input"|"loading"|"result"|"paywall";
export default function DecodePage(){
  const[phase,setPhase]=useState<Phase>(canDecodeToday()?"input":"paywall");
  const[dreamText,setDreamText]=useState("");
  const[mood,setMood]=useState("");
  const[recurring,setRecurring]=useState(false);
  const[result,setResult]=useState<DreamResult|null>(null);
  const decode=async()=>{
    if(!dreamText.trim())return;
    setPhase("loading");
    try{
      const res=await fetch("/api/decode",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({dream_text:dreamText,mood,is_recurring:recurring})});
      const data=await res.json();
      const dream:DreamResult={id:`d-${Date.now()}`,...data,mood,date:new Date().toISOString()};
      saveDream(dream);setResult(dream);setPhase("result");
    }catch{setPhase("input")}
  };
  return(
    <div className="min-h-screen bg-[#0B1121] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">{Array.from({length:20}).map((_,i)=>(<motion.div key={i} className="absolute w-0.5 h-0.5 rounded-full bg-white/20" style={{left:`${Math.random()*100}%`,top:`${Math.random()*100}%`}} animate={{opacity:[0.1,0.5,0.1]}} transition={{duration:3+Math.random()*3,repeat:Infinity,delay:Math.random()*5}}/>))}</div>
      <div className="relative z-10"><div className="flex items-center px-4 py-4"><Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm"><ArrowLeft size={16}/>Back</Link></div>
      <div className="max-w-lg mx-auto px-4 pb-20">
        <AnimatePresence mode="wait">
          {phase==="input"&&(<motion.div key="input" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}} className="mt-4 space-y-6">
            <div className="text-center"><Sparkles size={24} style={{color:"#4F46E5"}} className="mx-auto mb-3"/><h1 className="text-2xl font-black mb-1">What did you dream?</h1><p className="text-gray-400 text-sm">Describe everything you remember.</p></div>
            <textarea value={dreamText} onChange={e=>setDreamText(e.target.value)} placeholder="I was flying over an ocean and then fell into a library filled with doors..." rows={6} className="w-full px-4 py-3 rounded-xl bg-[#0F1629] border border-[#4F46E530] text-sm placeholder:text-gray-600 focus:outline-none focus:border-[#4F46E5] resize-none transition-colors"/>
            <div><p className="text-xs text-gray-400 mb-2">How did it feel?</p><div className="flex flex-wrap gap-2">{moods.map(m=>(<button key={m.v} onClick={()=>setMood(mood===m.v?"":m.v)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${mood===m.v?"indigo-gradient text-white":"glass text-gray-400"}`}>{m.e} {m.v}</button>))}</div></div>
            <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={recurring} onChange={e=>setRecurring(e.target.checked)} className="w-4 h-4 rounded accent-[#4F46E5]"/><span className="text-sm text-gray-400">This is a recurring dream</span></label>
            <button onClick={decode} disabled={!dreamText.trim()} className="w-full py-3.5 rounded-xl indigo-gradient text-white font-bold text-lg disabled:opacity-30">🌙 Decode My Dream</button>
          </motion.div>)}
          {phase==="loading"&&(<motion.div key="loading" initial={{opacity:0}} animate={{opacity:1}} className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
            <motion.div animate={{scale:[1,1.3,1],opacity:[0.5,1,0.5]}} transition={{duration:2,repeat:Infinity}}><div className="w-24 h-24 rounded-full blur-md" style={{background:"radial-gradient(circle,rgba(79,70,229,0.4),rgba(139,92,246,0.2))"}}/></motion.div>
            <p className="text-sm text-gray-400">Entering your dreamscape...</p>
          </motion.div>)}
          {phase==="result"&&result&&(<motion.div key="result" initial={{opacity:0}} animate={{opacity:1}} className="mt-6 space-y-5">
            <div className="text-center"><p className="text-xs text-gray-500 uppercase tracking-widest mb-2">{result.theme}</p><h1 className="text-2xl font-black mb-1" style={{fontFamily:"'Playfair Display',serif"}}>{result.title}</h1></div>
            <div className="rounded-2xl p-6" style={{background:`linear-gradient(160deg,${result.dream_color?.primary||"#4F46E5"}15,#0B1121,${result.dream_color?.secondary||"#8B5CF6"}10)`,border:`1px solid ${result.dream_color?.primary||"#4F46E5"}25`}}>
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">Symbols</p>
              <div className="space-y-3">{result.symbols?.map((s,i)=>(<div key={i} className="flex gap-3"><span className="text-xl flex-shrink-0">{s.emoji}</span><div><p className="text-sm font-bold">{s.name}</p><p className="text-xs text-gray-400">{s.interpretation}</p></div></div>))}</div>
            </div>
            <div className="glass rounded-xl p-5"><p className="text-xs text-gray-400 uppercase tracking-widest mb-2">The Hidden Meaning</p>{result.hidden_meaning?.split("\n").filter(Boolean).map((p,i)=>(<p key={i} className="text-sm text-gray-300 leading-relaxed mb-2">{p}</p>))}</div>
            <div className="rounded-2xl p-6 text-center" style={{background:`linear-gradient(160deg,${result.dream_color?.primary||"#4F46E5"}15,${result.dream_color?.secondary||"#8B5CF6"}10)`,border:`1px solid ${result.dream_color?.primary||"#4F46E5"}20`}}>
              <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mb-3">Message from Your Subconscious</p>
              <p className="text-xl font-bold leading-tight" style={{fontFamily:"'Playfair Display',serif",color:result.dream_color?.primary||"#A78BFA"}}>&ldquo;{result.subconscious_message}&rdquo;</p>
            </div>
            <div className="glass rounded-xl p-4"><p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Tonight&apos;s Reflection</p><p className="text-sm text-gray-300 italic">{result.reflection}</p></div>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/journal" className="glass rounded-xl py-3 text-sm font-medium flex items-center justify-center gap-1.5"><BookOpen size={14}/> Journal</Link>
              <button onClick={()=>{setPhase("input");setDreamText("");setResult(null)}} className="indigo-gradient rounded-xl py-3 text-sm font-bold text-white flex items-center justify-center gap-1.5"><RefreshCw size={14}/> New Dream</button>
            </div>
          </motion.div>)}
          {phase==="paywall"&&(<motion.div key="paywall" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6">
            <span className="text-5xl">🌙</span><h2 className="text-2xl font-black">Today&apos;s decode is used</h2><p className="text-gray-400 max-w-xs">One free decode per day. Your next dream awaits tomorrow.</p>
            <div className="glass rounded-xl p-6 w-full max-w-xs"><p className="font-bold mb-1">Go Pro — $3.99/mo</p><button className="w-full py-2.5 rounded-lg indigo-gradient text-white font-bold text-sm opacity-60 cursor-not-allowed mt-3">Coming Soon</button></div>
            <Link href="/" className="text-sm text-gray-500 hover:text-white">← Home</Link>
          </motion.div>)}
        </AnimatePresence>
      </div></div>
    </div>
  );
}
