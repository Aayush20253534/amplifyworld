"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect,useRef,useState } from "react";
import type { ChatAnswer, ChatLink, ChatMessage } from "@/lib/chat-knowledge";
import "./floating-chat.css";

type Entry = ChatMessage & { links?:ChatLink[]; mode?:ChatAnswer["mode"] };
const welcome:Entry={role:"assistant",content:"Hey! I'm Amply, your growth companion from AmplifyWorld. Let's turn your business questions into growth opportunities. Ask me about marketing, branding, websites or automation!"};
const quick=["Which services do you offer?","How much does marketing cost?","How can I generate more leads?","Show me your client work"];
export function FloatingChat(){
  const pathname=usePathname();
  const [open,setOpen]=useState(false);
  const [entries,setEntries]=useState<Entry[]>([welcome]);
  const [input,setInput]=useState("");
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState("");
  const launch=useRef<HTMLButtonElement>(null);
  const field=useRef<HTMLInputElement>(null);
  const list=useRef<HTMLDivElement>(null);
  const inflight=useRef<AbortController|null>(null);
  const sending=useRef(false);
  useEffect(()=>{if(open){field.current?.focus();}},[open]);
  useEffect(()=>{if(open && list.current)list.current.scrollTop=list.current.scrollHeight;},[entries,busy,open]);
  useEffect(()=>()=>inflight.current?.abort(),[]);
  useEffect(()=>{if(!open)return;const key=(event:KeyboardEvent)=>{if(event.key==="Escape"&&!event.defaultPrevented&&document.activeElement?.closest(".aw-chat-panel")){setOpen(false);launch.current?.focus();}};document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key);},[open]);
  function reset(){inflight.current?.abort();inflight.current=null;sending.current=false;setBusy(false);setEntries([welcome]);setInput("");setNotice("");field.current?.focus();}
  async function send(value:string){
    const text=value.trim().slice(0,1600);if(!text||sending.current)return;
    sending.current=true;setBusy(true);setNotice("");setInput("");
    const next:Entry[]=[...entries,{role:"user",content:text}];setEntries(next);
    const controller=new AbortController();inflight.current=controller;
    const timeout=setTimeout(()=>controller.abort(),27000);
    try{
      const messages=next.slice(-7).map(({role,content})=>({role,content:content.slice(0,1400)}));
      const response=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages}),signal:controller.signal});
      if(!response.ok)throw Error("Chat unavailable");
      const answer:ChatAnswer=await response.json();if(typeof answer.text!=="string")throw Error("Invalid response");
      if(inflight.current===controller)setEntries(current=>[...current,{role:"assistant",content:answer.text,links:answer.links,mode:answer.mode}]);
    }catch{if(inflight.current===controller)setNotice("Couldn't connect. Please try again, or talk to our team.");}
    finally{clearTimeout(timeout);if(inflight.current===controller){inflight.current=null;sending.current=false;setBusy(false);}}
  }
  if(pathname?.startsWith("/admin"))return null;
  return <aside className="aw-chat" aria-label="AmplifyWorld website chat">
    {open && <section className="aw-chat-panel" id="aw-chat-panel" aria-label="Chat with Amply">
      <header className="aw-chat-header">
        <div className="aw-chat-avatar"><Image src="/design/brand/favicon.png" width={32} height={32} alt="" /></div>
        <div className="aw-chat-heading"><strong>Amply</strong><span><i/> Your AI growth companion</span></div>
        <button type="button" className="aw-chat-tool" title="New conversation" aria-label="New conversation" onClick={reset}>↻</button>
        <button type="button" className="aw-chat-tool" aria-label="Close chat" onClick={()=>{setOpen(false);launch.current?.focus();}}>×</button>
      </header>
      <div className="aw-chat-messages" ref={list} role="log" aria-live="polite" aria-label="Conversation">
        {entries.map((entry,index)=><div key={index} className={"aw-chat-row "+entry.role}>
          <span className="aw-chat-speaker">{entry.role==="assistant"?"Amply":"You"}</span>
          <div className="aw-chat-bubble">{entry.content}
            {!!entry.links?.length&&<div className="aw-chat-links">{entry.links.filter(l=>l.href.startsWith("/")&&!l.href.startsWith("//")).map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)}>{l.label} <span aria-hidden="true">↗</span></Link>)}</div>}
          </div>
          {entry.mode==="knowledge"&&<small className="aw-chat-mode">Website knowledge answer</small>}
        </div>)}
        {entries.length===1&&<div className="aw-chat-quick">{quick.map(q=><button type="button" key={q} disabled={busy} onClick={()=>void send(q)}>{q} <span aria-hidden="true">↗</span></button>)}</div>}
        {busy&&<div className="aw-chat-thinking" role="status"><i/><i/><i/><span>Preparing a reply…</span></div>}
        {notice&&<div className="aw-chat-error" role="alert">{notice} <Link href="/contact#consultation" onClick={()=>setOpen(false)}>Contact us →</Link></div>}
      </div>
      <form className="aw-chat-form" onSubmit={e=>{e.preventDefault();void send(input);}}>
        <label className="aw-chat-sr" htmlFor="aw-chat-question">Ask a question</label>
        <input id="aw-chat-question" ref={field} value={input} onChange={e=>setInput(e.target.value)} maxLength={1600} placeholder="Ask us anything…" autoComplete="off"/>
        <button type="submit" disabled={busy||!input.trim()} aria-label="Send message"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m4 4 16 8-16 8 3-8-3-8Zm3 8h13" strokeLinejoin="round" strokeLinecap="round"/></svg></button>
      </form>
      <div className="aw-chat-foot"><span>AI can make mistakes. Avoid sharing sensitive details.</span><Link href="/contact#consultation" onClick={()=>setOpen(false)}>Talk to our team ↗</Link></div>
    </section>}
    <button ref={launch} type="button" className="aw-chat-launch" aria-label={open?"Minimise chat":"Open Amply chat"} aria-expanded={open} aria-controls={open?"aw-chat-panel":undefined} onClick={()=>setOpen(v=>!v)}>
      {open?<span className="aw-chat-down" aria-hidden="true">⌄</span>:<><svg viewBox="0 0 32 32" width="29" height="29" fill="none" aria-hidden="true"><path d="M6 7h20a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H14l-7 4v-4H6a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M11 15h.1M16 15h.1M21 15h.1" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/><path d="m23 1 1.3 3.7L28 6l-3.7 1.3L23 11l-1.3-3.7L18 6l3.7-1.3L23 1Z" fill="#f2d5ff"/></svg><span>Ask Amply</span></>}
    </button>
  </aside>;
}
