"use client";
export interface DreamSymbol { emoji:string; name:string; interpretation:string }
export interface DreamResult { id:string; title:string; theme:string; emotional_tone:{primary:string;secondary:string;intensity:number}; symbols:DreamSymbol[]; hidden_meaning:string; subconscious_message:string; reflection:string; dream_color:{primary:string;secondary:string}; mood:string; date:string }
export function getJournal():DreamResult[]{ if(typeof window==="undefined")return[]; try{return JSON.parse(localStorage.getItem("dd_journal")||"[]")}catch{return[]} }
export function saveDream(d:DreamResult){ if(typeof window==="undefined")return; const j=getJournal();j.unshift(d);localStorage.setItem("dd_journal",JSON.stringify(j.slice(0,100))) }
export function canDecodeToday():boolean{ const j=getJournal(); const today=new Date().toDateString(); return !j.some(d=>new Date(d.date).toDateString()===today) }
export function getStreak():number{ const j=getJournal(); if(!j.length)return 0; let s=1; const dates=[...new Set(j.map(d=>new Date(d.date).toDateString()))]; for(let i=1;i<dates.length;i++){ const diff=(new Date(dates[i-1]).getTime()-new Date(dates[i]).getTime())/86400000; if(Math.round(diff)===1)s++; else break; } return s }
export function getThemeStats():Record<string,number>{ const j=getJournal(); const t:Record<string,number>={}; j.forEach(d=>{t[d.theme]=(t[d.theme]||0)+1}); return t }
