"use client";

import { motion } from "framer-motion";
import { MessageSquare, Lightbulb, Code2, Users, Target } from "lucide-react";

interface Question {
  type: string;
  question: string;
  ideal_answer_framework: string;
}

interface InterviewQuestionsProps {
  questions: Question[];
}

export default function InterviewQuestions({ questions }: InterviewQuestionsProps) {
  if (!questions || questions.length === 0) return null;

  const getIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'technical': return <Code2 className="w-5 h-5 text-blue-400" />;
      case 'behavioral': return <Users className="w-5 h-5 text-purple-400" />;
      case 'situational': return <Target className="w-5 h-5 text-orange-400" />;
      default: return <MessageSquare className="w-5 h-5 text-gray-400" />;
    }
  };

  const getBadgeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'technical': return 'bg-blue-500/10 text-blue-300 border-blue-500/20';
      case 'behavioral': return 'bg-purple-500/10 text-purple-300 border-purple-500/20';
      case 'situational': return 'bg-orange-500/10 text-orange-300 border-orange-500/20';
      default: return 'bg-gray-500/10 text-gray-300 border-gray-500/20';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-5xl mx-auto mt-12 space-y-6"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-purple-500/20 rounded-2xl">
          <MessageSquare className="w-8 h-8 text-purple-400" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white">Interview Questions</h2>
          <p className="text-gray-400">Tailored specifically for this role and your background.</p>
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((q, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-colors"
          >
            <div className="flex flex-col md:flex-row gap-4 items-start">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-white font-medium text-sm shrink-0">
                    {i + 1}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1.5 ${getBadgeColor(q.type)}`}>
                    {getIcon(q.type)}
                    {q.type.charAt(0).toUpperCase() + q.type.slice(1)}
                  </span>
                </div>
                
                <h3 className="text-xl font-medium text-white ml-11">
                  {q.question}
                </h3>
                
                <div className="ml-11 mt-4 p-4 rounded-2xl bg-black/20 border border-white/5 relative">
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-blue-500 rounded-l-2xl" />
                  <h4 className="text-sm font-medium text-gray-400 flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4 text-yellow-400" />
                    Ideal Answer Framework
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {q.ideal_answer_framework}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
