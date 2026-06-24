"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface JDInputProps {
  onAnalyze: (jd: string) => Promise<void>;
  isLoading: boolean;
}

export default function JDInput({ onAnalyze, isLoading }: JDInputProps) {
  const [jd, setJd] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (jd.trim()) {
      onAnalyze(jd);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
        
        <h2 className="text-2xl font-semibold text-white mb-2 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" />
          Analyze Job Description
        </h2>
        <p className="text-gray-400 mb-6">Paste the job description below to extract key insights, flags, and culture clues.</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
            <textarea
              className="relative w-full h-64 bg-gray-900/80 text-gray-100 placeholder-gray-500 border border-white/10 rounded-2xl p-6 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none transition-all"
              placeholder="e.g. We are looking for a Senior Software Engineer with 5+ years of experience in React and Node.js..."
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              disabled={isLoading}
            />
          </div>
          
          <button
            type="submit"
            disabled={!jd.trim() || isLoading}
            className="w-full relative inline-flex h-14 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 font-medium text-white transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.4)] disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </span>
            ) : (
              <span className="flex items-center gap-2 text-lg">
                Extract Insights
              </span>
            )}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
