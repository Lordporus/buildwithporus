'use client';

import React, { useState } from 'react';
import { 
  Bot, Zap, Users, BarChart3, MessageCircle, 
  ArrowRight, CheckCircle2, Send, Cpu, Layers 
} from 'lucide-react';

export default function AutomationAgency() {
  const [formData, setFormData] = useState({ name: '', type: '', goal: '' });

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-slate-200 font-sans selection:bg-cyan-500/30">
      
      {/* Background Tech Mesh */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/30 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px]"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      {/* --- Navbar --- */}
      <nav className="fixed w-full z-50 bg-[#0a0f1c]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2">
            <Cpu className="text-cyan-400" /> 
            Build With Porus
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <button onClick={() => handleScroll('services')} className="hover:text-cyan-400 transition">Services</button>
            <button onClick={() => handleScroll('process')} className="hover:text-cyan-400 transition">How It Works</button>
            <button onClick={() => handleScroll('contact')} className="btn-primary ml-4 text-white">
              Book Free Audit
            </button>
          </div>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative z-10 pt-40 pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-900/30 border border-cyan-800 text-cyan-400 text-sm font-semibold mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Accepting New Clients for Q1 2026
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8 leading-tight">
            Automate Your Sales <br />
            <span className="neon-text">While You Sleep.</span>
          </h1>
          
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            We build intelligent <strong>WhatsApp & Telegram bots</strong> that capture leads, sell your courses, and manage clients—so you can focus on creating, not admin.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => handleScroll('contact')} className="btn-primary text-lg px-10">
              Start Automating
            </button>
            <button onClick={() => handleScroll('services')} className="px-8 py-3 rounded-full border border-slate-700 hover:bg-slate-800 transition text-white font-medium">
              View Solutions
            </button>
          </div>

          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-center gap-8 text-slate-500 text-sm font-medium">
            <span>TRUSTED BY COACHES & CREATORS IN:</span>
            <div className="flex gap-6 opacity-70">
              <span className="text-slate-300">E-Learning</span>
              <span className="text-slate-300">Fitness</span>
              <span className="text-slate-300">Agency</span>
              <span className="text-slate-300">Real Estate</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section id="services" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Systems We Build</h2>
            <p className="text-slate-400">Stop doing repetitive tasks. Let our agents handle it.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1 */}
            <div className="tech-card p-8 rounded-2xl group">
              <div className="w-12 h-12 bg-cyan-900/30 rounded-lg flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition">
                <MessageCircle size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">WhatsApp & Telegram Bots</h3>
              <p className="text-slate-400">Instant replies, FAQ handling, and automated support 24/7. Never miss a message again.</p>
            </div>

            {/* Service 2 */}
            <div className="tech-card p-8 rounded-2xl group">
              <div className="w-12 h-12 bg-emerald-900/30 rounded-lg flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Lead Capture Systems</h3>
              <p className="text-slate-400">Automatically qualify leads and save them to your CRM or Google Sheets instantly.</p>
            </div>

            {/* Service 3 */}
            <div className="tech-card p-8 rounded-2xl group">
              <div className="w-12 h-12 bg-purple-900/30 rounded-lg flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition">
                <Layers size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Digital Product Delivery</h3>
              <p className="text-slate-400">Someone buys your course? The bot instantly sends them the access link and login details.</p>
            </div>

            {/* Service 4 */}
            <div className="tech-card p-8 rounded-2xl group">
              <div className="w-12 h-12 bg-orange-900/30 rounded-lg flex items-center justify-center text-orange-400 mb-6 group-hover:scale-110 transition">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Sales Funnel Automation</h3>
              <p className="text-slate-400">Nurture sequences that turn cold leads into paying customers without you typing a word.</p>
            </div>

            {/* Service 5 */}
            <div className="tech-card p-8 rounded-2xl group">
              <div className="w-12 h-12 bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition">
                <BarChart3 size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">CRM Integration</h3>
              <p className="text-slate-400">Connect your chats to Airtable, Notion, or HubSpot. Keep your data organized automatically.</p>
            </div>

            {/* Service 6 */}
            <div className="tech-card p-8 rounded-2xl group">
              <div className="w-12 h-12 bg-pink-900/30 rounded-lg flex items-center justify-center text-pink-400 mb-6 group-hover:scale-110 transition">
                <Bot size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">AI Agents</h3>
              <p className="text-slate-400">Custom ChatGPT-4o integration that talks specifically like you and knows your business data.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- How It Works --- */}
      <section id="process" className="py-24 bg-slate-900/30 border-y border-white/5 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">How We Build Your <br /><span className="text-cyan-400">Automation Machine</span></h2>
              <div className="space-y-8">
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-900/50 border border-cyan-700 flex items-center justify-center text-cyan-400 font-bold">1</div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Audit & Strategy</h3>
                    <p className="text-slate-400">We analyze your current workflow to find where you are losing time and money.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-900/50 border border-cyan-700 flex items-center justify-center text-cyan-400 font-bold">2</div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Build & Integration</h3>
                    <p className="text-slate-400">We build the bots, connect the APIs, and set up the logic flow. You don't touch code.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-900/50 border border-cyan-700 flex items-center justify-center text-cyan-400 font-bold">3</div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Launch & Scale</h3>
                    <p className="text-slate-400">We deploy the system and hand over the keys. Watch your leads convert on autopilot.</p>
                  </div>
                </div>

              </div>
            </div>
            
            {/* Abstract Visual */}
            <div className="relative h-[400px] tech-card rounded-2xl flex items-center justify-center overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10"></div>
               {/* Visualizing a flow */}
               <div className="flex flex-col gap-4 items-center relative z-10">
                  <div className="bg-slate-800 p-4 rounded-xl border border-slate-600 flex items-center gap-3 w-64 shadow-xl">
                     <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center"><MessageCircle size={16} text-white /></div>
                     <div className="h-2 w-24 bg-slate-600 rounded"></div>
                  </div>
                  <div className="h-8 w-0.5 bg-slate-600"></div>
                  <div className="bg-slate-800 p-4 rounded-xl border border-slate-600 flex items-center gap-3 w-64 shadow-xl">
                     <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center"><Bot size={16} text-white /></div>
                     <div className="h-2 w-32 bg-slate-600 rounded"></div>
                  </div>
                  <div className="h-8 w-0.5 bg-slate-600"></div>
                  <div className="bg-slate-800 p-4 rounded-xl border border-slate-600 flex items-center gap-3 w-64 shadow-xl border-green-500/50">
                     <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center"><CheckCircle2 size={16} text-white /></div>
                     <div className="text-sm font-bold text-emerald-400">Sale Closed ($99)</div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Contact / CTA Section --- */}
      <section id="contact" className="py-24 px-6 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Automate?</h2>
          <p className="text-slate-400 text-lg">
            Fill out the form below. We'll identify exactly which parts of your business can be put on autopilot.
          </p>
        </div>

        <div className="max-w-md mx-auto tech-card p-8 rounded-2xl">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Your Name</label>
              <input 
                type="text" 
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none transition"
                placeholder="John Doe"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Business Type</label>
              <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none transition">
                <option>Course Creator / Coach</option>
                <option>Freelancer / Agency</option>
                <option>E-commerce</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">What do you want to automate?</label>
              <textarea 
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none transition h-32 resize-none"
                placeholder="I want to automate my lead follow-ups..."
              ></textarea>
            </div>

            <button className="w-full btn-primary flex items-center justify-center gap-2">
              Send Request <Send size={18} />
            </button>
            
            <p className="text-xs text-center text-slate-500 mt-4">
              We typically respond within 2 hours.
            </p>
          </form>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-12 border-t border-white/5 bg-[#05080f] text-center">
        <div className="flex items-center justify-center gap-2 mb-4 text-white font-bold text-xl">
           <Cpu className="text-cyan-600" /> Build With Porus
        </div>
        <p className="text-slate-500 text-sm mb-6">Automating the future of work.</p>
        <div className="flex justify-center gap-6 text-slate-400 text-sm">
          <a href="#" className="hover:text-cyan-400">WhatsApp</a>
          <a href="#" className="hover:text-cyan-400">Twitter</a>
          <a href="#" className="hover:text-cyan-400">Email</a>
        </div>
        <p className="text-slate-700 text-xs mt-8">© {new Date().getFullYear()} Build With Porus. All rights reserved.</p>
      </footer>

    </div>
  );
}