"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Loader2, ExternalLink, ShieldCheck, ArrowRight, Package, Mail, Phone, CheckCircle2 } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn, formatPrice } from "@/lib/utils";

interface ChatMessage {
  role: "user" | "bot";
  content: string;
  type?: "text" | "products" | "form" | "cta";
  metadata?: any;
}

export function KenkiChat() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      role: "bot", 
      content: "Welcome to Kenki Trader worldwide export. I'm your lead logistics assistant. What kind of construction machinery are you sourcing from Japan today?",
      type: "text"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [leadCaptured, setLeadCaptured] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  if (pathname?.startsWith("/admin")) return null;

  const handleSend = async (overrideText?: string) => {
    const textToSend = overrideText || input.trim();
    if (!textToSend || isLoading) return;

    setInput("");
    const updatedMessages = [...messages, { role: "user" as const, content: textToSend }];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({
            role: m.role === "user" ? "user" : "assistant",
            content: m.content
          }))
        })
      });

      const data = await response.json();
      
      if (data.messages) {
        // Handle multiple messages/components from AI
        setMessages(prev => [...prev, ...data.messages]);
      } else if (data.content) {
        setMessages(prev => [...prev, { role: "bot", content: data.content, type: data.type || "text", metadata: data.metadata }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: "bot", content: "I encountered a minor glitch. Our team is available on WhatsApp for immediate help.", type: "text" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-[100] flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div
          className="mb-4 flex flex-col overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-white shadow-[0_32px_80px_-16px_rgba(0,0,0,0.3)] border border-slate-100 animate-in slide-in-from-bottom-5 duration-500"
          style={{
            width: "min(420px, calc(100vw - 2rem))",
            // Never taller than viewport minus header (~96px) minus bottom bar (~80px)
            // Fill from button area up to just below the navbar (navbar ~96px + 8px gap)
            height: "calc(100dvh - 7.5rem)",
          }}
        >
          {/* Header */}
          <div className="bg-navy-950 p-6 text-white flex items-center justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5">
               <Bot className="h-24 w-24" />
            </div>
            <div className="flex items-center gap-4 relative z-10">
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500 text-navy-950 shadow-lg shadow-gold-500/20">
                  <Bot className="h-7 w-7" />
                </div>
                <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-navy-950 bg-green-500" />
              </div>
              <div>
                <div className="font-black text-xs uppercase tracking-[0.2em]">Kenki Intelligence</div>
                <div className="flex items-center gap-1.5 text-[10px] text-gold-500 font-bold uppercase tracking-widest mt-1">
                   Certified Export Assistant
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="relative z-10 p-2 hover:bg-white/10 rounded-full transition-all hover:rotate-90"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages Area — min-h-0 lets flex-1 shrink properly when window is height-capped */}
          <div
            ref={scrollRef}
            className="flex-1 min-h-0 overflow-y-auto p-6 space-y-6 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px]"
          >
            {messages.map((m, i) => (
              <div key={i} className={cn(
                "flex flex-col gap-2 max-w-[90%]",
                m.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
              )}>
                 <div className={cn("flex gap-3", m.role === "user" ? "flex-row-reverse" : "")}>
                    <div className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white shadow-sm mt-1",
                      m.role === "user" ? "bg-navy-800" : "bg-gold-500 text-navy-950"
                    )}>
                      {m.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    
                    <div className={cn(
                      "rounded-3xl px-5 py-3.5 text-[14px] font-medium leading-relaxed shadow-xl border",
                      m.role === "user" 
                        ? "bg-navy-950 text-white border-navy-900 rounded-tr-none" 
                        : "bg-white text-slate-700 border-slate-100 rounded-tl-none"
                    )}>
                      {m.content}
                    </div>
                 </div>

                 {/* Rich Components */}
                 {m.role === "bot" && m.type === "products" && m.metadata?.products && (
                    <div className="w-full mt-2 -ml-2 overflow-x-auto no-scrollbar py-2">
                       <div className="flex gap-4 px-2" style={{ width: 'max-content' }}>
                          {m.metadata.products.map((p: any, idx: number) => (
                             <button 
                                key={idx}
                                onClick={() => handleSend(`Tell me more about the ${p.name}`)}
                                className="w-[200px] flex-shrink-0 bg-white border border-slate-100 rounded-3xl p-4 shadow-lg text-left transition-all hover:border-gold-500 hover:-translate-y-1"
                             >
                                <div className="h-24 w-full bg-slate-50 rounded-2xl mb-3 flex items-center justify-center text-slate-300">
                                   <Package className="h-8 w-8" />
                                </div>
                                <div className="text-[10px] font-black uppercase tracking-widest text-gold-600 mb-1">{p.brand}</div>
                                <div className="text-xs font-black text-navy-950 truncate mb-2">{p.name}</div>
                                <div className="text-xs font-bold text-navy-600">{p.price ? formatPrice(p.price, p.currency || 'USD') : 'Price on Request'}</div>
                             </button>
                          ))}
                       </div>
                    </div>
                 )}

                 {m.role === "bot" && m.type === "form" && (
                    <div className="w-full bg-navy-50 border border-navy-100 rounded-3xl p-6 mt-4 shadow-inner">
                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-navy-400 mb-4 flex items-center gap-2">
                          <Mail className="h-3 w-3" /> Connect with Logistics Agent
                       </p>
                       <div className="space-y-3">
                          <input type="text" placeholder="Your Name" className="w-full bg-white border-slate-100 rounded-xl px-4 py-2.5 text-xs font-bold" />
                          <input type="email" placeholder="Preferred Email" className="w-full bg-white border-slate-100 rounded-xl px-4 py-2.5 text-xs font-bold" />
                          <button 
                            onClick={() => { setLeadCaptured(true); setMessages(prev => [...prev, { role: "bot", content: "Splendid. I've sent your request to our priority queue. A Japan-based agent will trace your inquiry shortly.", type: "text" }]) }}
                            className="w-full bg-navy-950 text-white font-black text-[10px] uppercase tracking-widest py-3 rounded-xl hover:bg-gold-500 hover:text-navy-950 transition-all"
                          >
                             Secure My CIF Quote
                          </button>
                       </div>
                    </div>
                 )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-3 mr-auto items-center animate-pulse">
                 <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gold-500/20 text-gold-600">
                    <Loader2 className="h-4 w-4 animate-spin" />
                 </div>
                 <div className="flex gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-bounce [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-bounce [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-bounce" />
                 </div>
              </div>
            )}
          </div>

          {/* Quick Actions (Lead the conversation) */}
          {!isLoading && messages.length < 5 && (
            <div className="px-6 py-2 flex gap-2 overflow-x-auto no-scrollbar bg-slate-50 border-t border-slate-100">
               {["View Excavators", "How to Buy?", "Shipping to Africa", "WhatsApp Agent"].map(label => (
                  <button 
                    key={label}
                    onClick={() => handleSend(label)}
                    className="whitespace-nowrap px-4 py-2 rounded-full border border-slate-200 bg-white text-[9px] font-black text-navy-950 uppercase tracking-widest hover:border-gold-500 shadow-sm transition-all"
                  >
                     {label}
                  </button>
               ))}
            </div>
          )}

          {/* Input Area */}
          <div className="p-6 border-t border-slate-100 bg-white">
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Message Kenki Global..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="w-full rounded-2xl border-slate-200 bg-slate-50 py-4 pl-6 pr-14 text-sm font-medium placeholder:text-slate-400 focus:border-gold-500 transition-all font-mono"
              />
              <button 
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                className="absolute right-2.5 flex h-10 w-10 items-center justify-center rounded-[1rem] bg-navy-950 text-white transition-all hover:bg-gold-500 hover:text-navy-950 disabled:opacity-50 shadow-md"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
            {/*<div className="mt-4 flex items-center justify-center gap-6 text-[9px] font-black uppercase tracking-[0.2em] text-slate-300">
               <span className="flex items-center gap-1.5"><ShieldCheck className="h-3 w-3" /> Industrial AI</span>
               <span className="flex items-center gap-1.5 text-navy-950 font-bold"><ExternalLink className="h-3 w-3" /> Japan HQ Direct</span>
            </div> */}
          </div>
        </div>
      )}

      {/* Floating Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex h-16 w-16 items-center justify-center rounded-[1.8rem] shadow-2xl transition-all duration-500 hover:scale-110 active:scale-95 group",
          isOpen ? "bg-white text-navy-950 rotate-90" : "bg-navy-950 text-white"
        )}
      >
        {isOpen ? <X className="h-8 w-8" /> : (
           <div className="relative">
              <MessageCircle className="h-8 w-8" />
              <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-gold-500 animate-ping" />
           </div>
        )}
        {!isOpen && (
           <div className="absolute -top-3 -left-3 bg-gold-500 text-navy-950 text-[10px] font-black px-3 py-1 rounded-full whitespace-nowrap shadow-xl scale-0 group-hover:scale-100 transition-transform origin-bottom-right">
              Chat with Kenki
           </div>
        )}
      </button>
    </div>
  );
}
