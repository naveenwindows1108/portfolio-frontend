// src/components/ContactForm.tsx
"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function ContactForm() {
  // State to hold user input
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // State to handle the UI feedback (loading, success, error)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  // Update state when user types
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle the form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevents the page from refreshing
    setStatus("loading");

    // Grab the API URL from env variables, fallback to localhost
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

    try {
      const res = await fetch(`${API_URL}/contact/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" }); // Clear form
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      setStatus("error");
    }
  };

  // SUCCESS UI
  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 animate-in fade-in duration-500">
        <div className="w-16 h-16 bg-teal-400/10 rounded-full flex items-center justify-center mb-4">
          <CheckCircle size={32} className="text-teal-400" />
        </div>
        <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
        <p className="text-neutral-400">Thank you for reaching out. I'll get back to you as soon as possible.</p>
        <button 
          onClick={() => setStatus("idle")} 
          className="text-teal-400 hover:text-teal-300 transition-colors mt-4 text-sm font-medium"
        >
          Send another message
        </button>
      </div>
    );
  }

  // DEFAULT & ERROR UI
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      
      {/* Error Message Banner */}
      {status === "error" && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-lg flex items-center gap-3">
          <AlertCircle size={20} />
          <p className="text-sm">Something went wrong connecting to the server. Please try again.</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm text-neutral-400 font-medium">Name</label>
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="John Doe" 
            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal-400 transition-colors" 
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-neutral-400 font-medium">Email</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="john@example.com" 
            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal-400 transition-colors" 
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="text-sm text-neutral-400 font-medium">Subject</label>
        <input 
          type="text" 
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          placeholder="Job Opportunity" 
          className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal-400 transition-colors" 
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm text-neutral-400 font-medium">Message</label>
        <textarea 
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5} 
          placeholder="Hi Naveen, I'd like to discuss..." 
          className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal-400 transition-colors resize-none"
        ></textarea>
      </div>

      <button 
        type="submit" 
        disabled={status === "loading"}
        className="bg-teal-500 hover:bg-teal-400 disabled:opacity-50 disabled:cursor-not-allowed text-neutral-950 font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors w-full md:w-auto self-end"
      >
        {status === "loading" ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send size={18} /> Send Message
          </>
        )}
      </button>
    </form>
  );
}