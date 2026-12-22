import { useEffect, useState } from 'react'
import { motion } from "motion/react";
import { generateNotes } from "../services/api";
import { useDispatch } from 'react-redux';
import { updateCredits } from '../redux/userSlice';

function TopicForm({setResult, setLoading, loading, setError}) {
  const [topic, setTopic] = useState("");
  const [classLevel, setClassLevel] = useState("");
  const [examType, setExamType] = useState("");
  const [revisionMode, setRevisionMode] = useState(false);
  const [includeDiagram, setIncludeDiagram] = useState(false);
  const [includeChart, setIncludeChart] = useState(false);
  const [progress, setProgress] = useState(0);
  const dispatch = useDispatch()

  useEffect(() => {
    if (!loading) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return 95;
        const step = prev < 50 ? 6 : prev < 80 ? 3 : 1;
        return Math.min(prev + step, 95);
      });
    }, 350);

    return () => clearInterval(interval);
  }, [loading]);

  const handleSubmit = async () => {
    if (!topic.trim()) {
      setError("Please enter the topic");
      return;
    }
    setError("");
    setProgress(5);
    setLoading(true);
    setResult(null);
    try {
      const result = await generateNotes({
        topic,
        classLevel,
        examType,
        revisionMode,
        includeDiagram,
        includeChart,
      });
      setResult({ data: result.data, topic: topic.trim() });
      setLoading(false);
      setProgress(0);
      setClassLevel("");
      setTopic("");
      setExamType("");
      setIncludeChart(false);
      setRevisionMode(false);
      setIncludeDiagram(false);
      if(typeof result.creditsLeft == "number"){
        dispatch(updateCredits(result.creditsLeft));
      }

    } catch (error) {
      console.log(error);
      setError("Failed to fetch notes from server");
      setLoading(false);
      setProgress(0);
    }
  };

  return (
    <div className="w-full max-w-6xl space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full bg-white/10 rounded-2xl bg-clip-padding backdrop-filter backdrop-blur-xl border border-white/20 p-10 sm:p-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] text-white space-y-6"
      >
      <input
        type="text"
        className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm sm:text-base text-white placeholder:text-blue-100/50 backdrop-blur-md shadow-inner focus:outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25 focus:bg-white/15 transition-all duration-200"
        placeholder="Enter class / level (e.g. Class 12, B.Tech, Beginner)"
        onChange={(e) => setClassLevel(e.target.value)}
        value={classLevel}
      />

      <input
        type="text"
        className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm sm:text-base text-white placeholder:text-blue-100/50 backdrop-blur-md shadow-inner focus:outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25 focus:bg-white/15 transition-all duration-200"
        placeholder="Enter exam type (e.g. CBSE, JEE, Semester Exam)"
        onChange={(e) => setExamType(e.target.value)}
        value={examType}
      />

      <input
        type="text"
        className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm sm:text-base text-white placeholder:text-blue-100/50 backdrop-blur-md shadow-inner focus:outline-none focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25 focus:bg-white/15 transition-all duration-200"
      placeholder="Enter topic (e.g. Web Development)"
        onChange={(e)=>setTopic(e.target.value)}
        value={topic}
      />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <Toggle
          label="Revision Mode"
          checked={revisionMode}
          onChange={() => setRevisionMode((prev) => !prev)}
        />

        <Toggle
          label="Include Diagram"
          checked={includeDiagram}
          onChange={() => setIncludeDiagram((prev) => !prev)}
        />

        <Toggle
          label="Include Chart"
          checked={includeChart}
          onChange={() => setIncludeChart((prev) => !prev)}
        />
      </div>

      <motion.button
        type="button"
        onClick={handleSubmit}
        disabled={loading}
        whileHover={{ scale: loading ? 1 : 1.03, y: loading ? 0 : -2 }}
        whileTap={{ scale: loading ? 1 : 0.98 }}
        transition={{ type: "spring", stiffness: 350, damping: 20 }}
        className="w-full mt-2 inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer bg-white hover:bg-cyan-50 hover:border-cyan-300 disabled:opacity-60 disabled:cursor-not-allowed text-slate-900 text-sm sm:text-base font-semibold py-3.5 px-6 rounded-xl border border-white/80 shadow-[0_6px_20px_rgba(0,0,0,0.28)] hover:shadow-[0_12px_32px_rgba(56,189,248,0.45)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80"
      >
        {loading ? "Generating..." : "Generate Notes"}
      </motion.button>

      {loading && (
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-xs text-cyan-200/90">
            <span>Generating your notes, please wait...</span>
            <span className="font-semibold tabular-nums">{progress}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-cyan-200 to-white shadow-[0_0_12px_rgba(103,232,249,0.7)]"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </div>
        </div>
      )}
      </motion.div>

    
    </div>
  )
}


function Toggle({ label, checked, onChange }) {
  return (
    <div
      onClick={onChange}
      className="flex items-center justify-between gap-3 rounded-xl bg-white/5 border border-white/15 px-4 py-3 cursor-pointer select-none hover:bg-white/10 transition-colors duration-200"
    >
      <span className="text-sm font-medium text-white/90">{label}</span>
      <motion.div
        className={`w-11 h-6 flex items-center rounded-full p-1 border transition-colors duration-200 ${
          checked
            ? "bg-cyan-400/80 border-cyan-300/60"
            : "bg-white/15 border-white/20"
        }`}
      >
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={`w-4 h-4 rounded-full bg-white shadow-sm ${
            checked ? "ml-auto" : "mr-auto"
          }`}
        />
      </motion.div>
    </div>
  );
}

export default TopicForm
