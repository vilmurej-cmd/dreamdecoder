"use client";
import { motion } from "framer-motion";
import { ArrowRight, Moon } from "lucide-react";
import Link from "next/link";
export default function HomePage() {
  const moonPhase = () => { const d=new Date(); const y=d.getFullYear(); const m=d.getMonth()+1; const day=d.getDate(); const c=Math.floor(y/100); const n=y-19*Math.floor(y/19); const k=Math.floor((c-17)/25); const i1=(c-Math.floor(c/4)-Math.floor((c-k)/3)+19*n+15)%30; const i2=i1-Math.floor(i1/28)*(1-Math.floor(i1/28)*Math.floor(29/(i1+1))*Math.floor((21-n)/11)); const j=(y+Math.floor(y/4)+i2+2-c+Math.floor(c/4))%7; const l=i2-j; const mo=3+Math.floor((l+40)/44); const da=l+28-31*Math.floor(mo/4); const phase=((Date.UTC(y,m-1,day)-Date.UTC(y,mo-1,da))/86400000+29.53)%29.53; if(phase<3.69)return"🌑 New Moon"; if(phase<7.38)return"🌒 Waxing Crescent"; if(phase<11.07)return"🌓 First Quarter"; if(phase<14.76)return"🌔 Waxing Gibbous"; if(phase<18.45)return"🌕 Full Moon"; if(phase<22.14)return"🌖 Waning Gibbous"; if(phase<25.83)return"🌗 Last Quarter"; return"🌘 Waning Crescent"; };
  return (
    <div className="min-h-screen bg-[#0B1121]">
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">{Array.from({length:30}).map((_,i)=>(<motion.div key={i} className="absolute w-0.5 h-0.5 rounded-full bg-white/30" style={{left:`${Math.random()*100}%`,top:`${Math.random()*100}%`}} animate={{opacity:[0.2,0.8,0.2],scale:[0.8,1.2,0.8]}} transition={{duration:2+Math.random()*3,repeat:Infinity,delay:Math.random()*4}}/>))}</div>
        <div className="absolute inset-0"><div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full blur-[120px]" style={{backgroundColor:"rgba(79,70,229,0.08)"}}/></div>
        <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="relative z-10 text-center max-w-lg">
          <motion.div className="text-6xl mb-6 inline-block" animate={{y:[0,-8,0]}} transition={{duration:4,repeat:Infinity}}>🌙</motion.div>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-4"><span className="indigo-text">DREAM</span> DECODER</h1>
          <p className="text-xl text-gray-400 mb-3">Your subconscious is speaking. Let&apos;s listen.</p>
          <p className="text-xs text-gray-500 mb-10">{moonPhase()}</p>
          <Link href="/decode" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl indigo-gradient text-white font-bold text-lg hover:opacity-90 transition-all group">Decode My Dream <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/></Link>
        </motion.div>
      </section>
      <section className="py-20 px-4 text-center">
        <h2 className="text-3xl font-black mb-4">Every dream is a letter from the deepest part of you.</h2>
        <p className="text-gray-400 mb-8">One free decode per day. Because you only dream once a night.</p>
        <Link href="/decode" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl indigo-gradient text-white font-bold text-lg hover:opacity-90 transition-all"><Moon size={20}/> Decode Now</Link>
      </section>
      <footer className="border-t border-[#4F46E520] py-8 px-4 text-center">
        <p className="text-xs text-gray-500">A <a href="https://vilmureventures.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#4F46E5] transition-colors">Vilmure Ventures</a> App</p>
        <div className="flex items-center justify-center gap-4 mt-3"><Link href="/journal" className="text-xs text-gray-500 hover:text-white transition-colors">Journal</Link><Link href="/about" className="text-xs text-gray-500 hover:text-white transition-colors">About</Link></div>
      </footer>
    </div>
  );
}
