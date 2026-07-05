"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  sender: "bot" | "user";
  text: string;
  isLeadForm?: boolean;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hey! Welcome to SLAM Fitness Madambakkam. 👋 I'm your digital trainer. What can I help you with today?",
    },
  ]);
  const [formData, setFormData] = useState({ name: "", phone: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToEnd = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToEnd();
  }, [messages, isOpen]);

  const presetQuestions = [
    {
      q: "Tell me about the 45-day challenge",
      a: "The 45-Day Transformation Challenge is our signature program! It includes customized daily diet plans, dedicated coaching, and intensive workouts. Our clients get mind-blowing results, like Sathiesh Arunachalam, who lost 15.1 kg in 45 days, dropping from 136.9 kg to 121.8 kg! Coach Arvind Sir and other certified coaches will guide you throughout.",
    },
    {
      q: "What are your timings & location?",
      a: "We are open Monday to Sunday from 5:00 AM to 10:00 PM. We are located at No. 44B, Shaw Wallace Colony III Street, Adambakkam/Madambakkam, Chennai. Come visit us for a tour!",
    },
    {
      q: "What are the membership fees?",
      a: "We offer flexible monthly, quarterly, half-yearly, and annual memberships. Our packages represent the best premium value in Chennai, and we have optional Personal Trainer (PT) courses for focused guidance. Drop your phone number below and our team will send you the current pricing catalog!",
    },
    {
      q: "Book a Free 1-Day Trial",
      a: "Awesome! Let's get you set up for a free 1-day pass. Please fill out your details below and coach Arvind Sir or our front desk will call you to schedule it:",
      isLead: true,
    },
  ];

  const handleSelectQuestion = (qText: string, aText: string, isLead?: boolean) => {
    // Add user's question
    setMessages((prev) => [...prev, { sender: "user", text: qText }]);

    // Add bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: aText, isLeadForm: isLead },
      ]);
    }, 400);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Simulate database write
    setIsSubmitted(true);
    setMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        text: `Awesome! Thank you ${formData.name}. Arvind Sir or our reception team will contact you shortly on ${formData.phone} to activate your 1-day pass! 🏋️‍♂️💪`,
      },
    ]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Chat Bubble Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-14 h-14 bg-brand-red text-zinc-100 rounded-full shadow-lg hover:scale-105 hover:bg-brand-lightRed transition-all duration-200 focus:outline-none"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>

      {/* Chat Window Panel */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[350px] sm:w-[380px] h-[500px] bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-zinc-950 p-4 border-b border-zinc-800 flex items-center space-x-3">
            <div className="relative">
              <span className="block w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-zinc-900 absolute bottom-0 right-0"></span>
              <div className="w-10 h-10 rounded-full bg-brand-red/10 border border-brand-red/40 flex items-center justify-center font-heading text-lg font-bold text-brand-red">
                SL
              </div>
            </div>
            <div>
              <h4 className="text-sm font-bold text-zinc-100 font-heading">SLAM Assistant</h4>
              <p className="text-xs text-zinc-400">Arvind Sir & Staff Online</p>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-2xl p-3.5 text-sm ${
                    msg.sender === "user"
                      ? "bg-brand-red text-zinc-100 rounded-tr-none font-medium"
                      : "bg-zinc-950 border border-zinc-800 text-zinc-300 rounded-tl-none leading-relaxed"
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Inline Lead Capture Form */}
                  {msg.isLeadForm && !isSubmitted && (
                    <form onSubmit={handleFormSubmit} className="mt-4 space-y-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full bg-zinc-900 border border-zinc-800 text-zinc-100 rounded px-3 py-2 text-xs focus:border-brand-red outline-none"
                          placeholder="Enter your name"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full bg-zinc-900 border border-zinc-800 text-zinc-100 rounded px-3 py-2 text-xs focus:border-brand-red outline-none"
                          placeholder="e.g. +91 9876543210"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-brand-red text-white font-bold uppercase tracking-wider font-heading py-2 rounded text-xs hover:bg-brand-lightRed transition-all duration-200"
                      >
                        Submit & Request Pass
                      </button>
                    </form>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Footer */}
          <div className="bg-zinc-950/80 p-3 border-t border-zinc-800 space-y-2 max-h-[160px] overflow-y-auto">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider px-1">Quick Options</p>
            <div className="flex flex-wrap gap-1.5">
              {presetQuestions.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectQuestion(item.q, item.a, item.isLead)}
                  className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs px-3 py-1.5 rounded-full border border-zinc-800/80 transition-colors duration-200 text-left"
                >
                  {item.q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
