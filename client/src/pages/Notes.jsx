import { motion } from "motion/react";
import Navbar from "../components/Navbar";
import TopicForm from "../components/TopicForm";
import { useState } from "react";
import SideBar from "../components/SideBar";
import FinalResult from "../components/FinalResult";

function Notes() {
    const [loading,setLoading]= useState(false)
    const [result,setResult]= useState(null)
    const [error,setError]= useState("")
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-notexa-premium text-white px-8 sm:px-14 lg:px-24 xl:px-32 py-6 lg:py-8">
    <Navbar/>
    <motion.div
      
      className="flex-1 w-full flex flex-col items-center justify-center py-8"
    >
        <TopicForm loading={loading} setLoading={setLoading} setResult={setResult} setError={setError}/>
    </motion.div>

    {loading && (
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ repeat: Infinity, duration: 1.2 }}
        className="text-center text-blue-100 font-medium mb-6"
      >
        Generating exam-focused notes...
      </motion.div>
    )}

    {error && (
      <div className="mb-6 text-center text-red-400 font-medium">
        {error}
      </div>
    )}

    { result && <motion.div 
     initial={{opacity:0, y:30}}
     animate = {{opacity:1, y:0}}
     transition={{duration:0.4}}
     className="w-full max-w-6xl mx-auto grid grid-cols-1 items-start gap-6 lg:grid-cols-4 pb-10">
        <div className="min-w-0 rounded-2xl bg-white p-5 sm:p-6 text-gray-800 shadow-[0_15px_40px_rgba(0,0,0,0.15)] lg:col-span-1">
          <SideBar result={result.data} />
        </div>
        <div className="min-w-0 rounded-2xl bg-white p-5 sm:p-6 text-gray-800 shadow-[0_15px_40px_rgba(0,0,0,0.15)] lg:col-span-3">
          <FinalResult result={result.data} topic={result.topic} />
        </div>
      </motion.div>}

    </div>
  )
}

export default Notes