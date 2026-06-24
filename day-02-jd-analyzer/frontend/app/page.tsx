"use client";

import { useState } from "react";
import JDInput from "@/components/JDInput";
import JDResults from "@/components/JDResults";
import InterviewQuestions from "@/components/InterviewQuestions";
import { Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [jdAnalysis, setJdAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const [questions, setQuestions] = useState<any[]>([]);
  const [isGeneratingQs, setIsGeneratingQs] = useState(false);
  
  const [resume, setResume] = useState("");

  const handleAnalyze = async (jd: string) => {
    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/analyze-jd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jd }),
      });
      if (!res.ok) throw new Error("Failed to analyze JD");
      const data = await res.json();
      setJdAnalysis(data);
      setQuestions([]); // reset questions on new analysis
    } catch (error) {
      console.error(error);
      alert("Something went wrong during analysis. Make sure the backend is running and your API key is set.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerateQuestions = async () => {
    if (!jdAnalysis) return;
    setIsGeneratingQs(true);
    try {
      const res = await fetch("/api/gen-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jd_analysis: jdAnalysis, resume }),
      });
      if (!res.ok) throw new Error("Failed to generate questions");
      const data = await res.json();
      setQuestions(data);
    } catch (error) {
      console.error(error);
      alert("Something went wrong generating questions.");
    } finally {
      setIsGeneratingQs(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-purple-500/30 overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px] mix-blend-screen" />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-16 md:py-24">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-purple-300">
            <span className="flex w-2 h-2 rounded-full bg-purple-500 mr-2 animate-pulse" />
            AI-Powered Recruitment Copilot
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Crack Your Next <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500">
              Dream Interview
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Analyze any job description instantly to uncover red flags, culture clues, and get personalized interview questions.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!jdAnalysis && (
            <motion.div
              key="input"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
            >
              <JDInput onAnalyze={handleAnalyze} isLoading={isAnalyzing} />
            </motion.div>
          )}

          {jdAnalysis && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              <JDResults 
                data={jdAnalysis} 
                onGenerateQuestions={() => {}} // Disabled here to move button to resume section
              />

              {!questions.length && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="max-w-3xl mx-auto bg-white/5 border border-white/10 p-8 rounded-3xl"
                >
                  <h3 className="text-xl font-semibold mb-4 text-white">Customize Questions</h3>
                  <p className="text-gray-400 mb-4 text-sm">
                    Optionally paste your resume or background summary so the AI can tailor the questions to your exact experience.
                  </p>
                  <textarea
                    className="w-full h-32 bg-black/40 text-gray-200 placeholder-gray-600 border border-white/10 rounded-xl p-4 mb-6 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none"
                    placeholder="Paste your resume summary here (optional)..."
                    value={resume}
                    onChange={(e) => setResume(e.target.value)}
                  />
                  <button
                    onClick={handleGenerateQuestions}
                    disabled={isGeneratingQs}
                    className="w-full flex items-center justify-center h-14 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 font-medium text-white transition-all hover:opacity-90 disabled:opacity-50"
                  >
                    {isGeneratingQs ? (
                      <span className="flex items-center gap-2"><Loader2 className="w-5 h-5 animate-spin"/> Generating...</span>
                    ) : (
                      "Generate Interview Questions"
                    )}
                  </button>
                </motion.div>
              )}

              {questions.length > 0 && (
                <InterviewQuestions questions={questions} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
