"use client";

import { motion } from "framer-motion";
import { 
  Briefcase, Building2, CheckCircle2, AlertTriangle, 
  Flag, DollarSign, Users, Target, ArrowRight 
} from "lucide-react";

interface JDResultsProps {
  data: any;
  onGenerateQuestions: () => void;
}

export default function JDResults({ data, onGenerateQuestions }: JDResultsProps) {
  if (!data) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="w-full max-w-5xl mx-auto space-y-6"
    >
      {/* Header Info */}
      <motion.div variants={itemVariants} className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <Briefcase className="text-blue-400" />
            {data.role}
          </h2>
          <p className="text-xl text-gray-400 mt-2 flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            {data.company}
          </p>
        </div>
        <button
          onClick={onGenerateQuestions}
          className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-xl bg-purple-600/20 border border-purple-500/50 px-6 font-medium text-purple-300 transition-all hover:bg-purple-600 hover:text-white"
        >
          <span className="flex items-center gap-2">
            Generate Interview Questions
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </span>
        </button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skills */}
        <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 p-6 rounded-3xl">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-400" />
            Required Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {data.required_skills?.map((skill: string, i: number) => (
              <span key={i} className="px-3 py-1 bg-green-500/10 text-green-300 rounded-lg text-sm border border-green-500/20">
                {skill}
              </span>
            ))}
          </div>
          
          <h3 className="text-lg font-semibold text-white mt-6 mb-4 flex items-center gap-2">
            <SparklesIcon className="w-5 h-5 text-blue-400" />
            Nice to Have
          </h3>
          <div className="flex flex-wrap gap-2">
            {data.nice_to_have?.map((skill: string, i: number) => (
              <span key={i} className="px-3 py-1 bg-blue-500/10 text-blue-300 rounded-lg text-sm border border-blue-500/20">
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Flags */}
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="bg-red-500/5 border border-red-500/20 p-6 rounded-3xl">
            <h3 className="text-lg font-semibold text-red-400 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Red Flags
            </h3>
            <ul className="space-y-2">
              {data.red_flags?.length > 0 ? data.red_flags.map((flag: string, i: number) => (
                <li key={i} className="text-gray-300 text-sm flex items-start gap-2">
                  <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                  {flag}
                </li>
              )) : <p className="text-gray-500 text-sm">None detected.</p>}
            </ul>
          </div>

          <div className="bg-emerald-500/5 border border-emerald-500/20 p-6 rounded-3xl">
            <h3 className="text-lg font-semibold text-emerald-400 mb-3 flex items-center gap-2">
              <Flag className="w-5 h-5" />
              Green Flags
            </h3>
            <ul className="space-y-2">
              {data.green_flags?.length > 0 ? data.green_flags.map((flag: string, i: number) => (
                <li key={i} className="text-gray-300 text-sm flex items-start gap-2">
                  <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  {flag}
                </li>
              )) : <p className="text-gray-500 text-sm">None detected.</p>}
            </ul>
          </div>
        </motion.div>

        {/* Insights */}
        <motion.div variants={itemVariants} className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
            <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-yellow-400" />
              Salary Signals
            </h3>
            <p className="text-gray-300 text-sm">{data.salary_signals}</p>
          </div>
          
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
            <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <Users className="w-5 h-5 text-pink-400" />
              Culture Clues
            </h3>
            <ul className="space-y-2">
              {data.culture_clues?.map((clue: string, i: number) => (
                <li key={i} className="text-gray-300 text-sm flex items-start gap-2">
                  <span className="mt-1.5 block w-1 h-1 rounded-full bg-pink-500 shrink-0" />
                  {clue}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
            <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
              <Target className="w-5 h-5 text-orange-400" />
              Interview Style
            </h3>
            <p className="text-gray-300 text-sm">{data.interview_style}</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function SparklesIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}
