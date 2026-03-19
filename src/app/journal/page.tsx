"use client";
import { motion } from "framer-motion";
import { ArrowLeft, Flame, Moon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getJournal, getStreak, getThemeStats, type DreamResult } from "@/lib/store";
export default function JournalPage(){
  const[journal,setJournal]=useState<DreamResult[]>([]);
  const[streak,setStreak]=useState(0);
  const[themes,setThemes]=useState<Record<string,number>>({});
  useEffect(()=>{setJournal(getJournal());setStreak(getStreak());setThemes(getThemeStats())},[]);
  const topThemes=Object.entries(themes).sort((a,b)=>b[1]-a[1]).slice(0,5);
  return(
    <div className="min-h-screen bg-[#0B1121]"><div className="max-w-lg mx-auto px-4 py-6">
      <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
      <h1 className="text-2xl font-black mb-6">Dream Journal</h1>
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="glass rounded-xl p-4 text-center"><Flame size={14} className="mx-auto mb-1 text-orange-400"/><p className="text-xl font-black text-orange-400">{streak}</p><p className="text-[10px] text-gray-500 uppercase">Streak</p></div>
        <div className="glass rounded-xl p-4 text-center"><p className="text-xl font-black" style={{color:"#4F46E5"}}>{journal.length}</p><p className="text-[10px] text-gray-500 uppercase">Dreams</p></div>
        <div className="glass rounded-xl p-4 text-center"><p className="text-xl font-black text-purple-400">{Object.keys(themes).length}</p><p className="text-[10px] text-gray-500 uppercase">Themes</p></div>
      </div>
      {topThemes.length>0&&<div className="mb-6"><p className="text-xs text-gray-400 mb-2 uppercase tracking-wider">Common Themes</p><div className="flex flex-wrap gap-1.5">{topThemes.map(([t,c])=>(<span key={t} className="px-2 py-1 rounded-full text-[10px] font-medium" style={{backgroundColor:"rgba(79,70,229,0.15)",color:"#A78BFA"}}>{t} ({c})</span>))}</div></div>}
      {journal.length===0?(<div className="text-center py-20"><Moon size={32} className="text-gray-600 mx-auto mb-3"/><p className="text-gray-500">No dreams yet.</p><Link href="/decode" className="text-sm mt-2 inline-block" style={{color:"#4F46E5"}}>Decode your first →</Link></div>):(
        <div className="space-y-3">{journal.map((d,i)=>(<motion.div key={d.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.03}} className="rounded-xl p-4" style={{background:`linear-gradient(160deg,${d.dream_color?.primary||"#4F46E5"}10,#0B1121)`,border:`1px solid ${d.dream_color?.primary||"#4F46E5"}15`}}>
          <div className="flex items-center justify-between mb-1"><p className="font-bold text-sm" style={{fontFamily:"'Playfair Display',serif"}}>{d.title}</p><span className="text-xs text-gray-500">{new Date(d.date).toLocaleDateString()}</span></div>
          <span className="text-[10px] px-2 py-0.5 rounded-full" style={{backgroundColor:"rgba(79,70,229,0.15)",color:"#A78BFA"}}>{d.theme}</span>
          <p className="text-xs text-gray-400 mt-2 italic truncate">&ldquo;{d.subconscious_message}&rdquo;</p>
        </motion.div>))}</div>
      )}
    </div></div>
  );
}
