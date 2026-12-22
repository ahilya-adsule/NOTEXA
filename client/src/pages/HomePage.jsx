import { motion } from 'motion/react'
import Navbar from '../components/Navbar'
import img from "../assets//notexa_hero_image.png"
import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom'

function HomePage() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-notexa-premium text-white px-8 sm:px-14 lg:px-24 xl:px-32 py-6 lg:py-8">
      <Navbar/>
      {/*top*/}
      <section className="relative z-0 flex-1 w-full py-8 lg:py-12 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
      <div style={{ perspective: 1000 }}>
        <motion.div
          initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        whileHover={{ y: -12, rotateX: 8, rotateY: -8, scale: 1.05 }}
          className="flex flex-col items-start justify-center gap-6 bg-clip-padding  p-6 sm:p-8 "
          style={{transformStyle:"preserve-3d"}}
        >
        <motion.h1
          initial={{ opacity: 0, y: 20, z: 40 }}
          animate={{ opacity: 1, y: 0, z: 40 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{ y: -2, z: 48, rotateX: 2, rotateY: -2, scale: 1.005 }}
          style={{
            filter:
              "drop-shadow(0 12px 24px rgba(0, 0, 0, 0.7)) drop-shadow(0 4px 16px rgba(56, 189, 248, 0.25))",
          }}
          className="text-6xl sm:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight text-white cursor-default"
        >
          Create Smart <br />
          <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
            AI Notes in Seconds
          </span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 15, z: 25 }}
          animate={{ opacity: 1, y: 0, z: 25 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          whileHover={{ y: -4, z: 50, rotateX: 3, rotateY: -3, scale: 1.01 }}
          className="text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-xl cursor-default"
          style={{ textShadow: "0 14px 30px rgba(0, 0, 0, 0.35)" }}
        >
        Generate exam-focused notes, project documentation, flowcharts, and revision-ready content using AI - faster,cleaner and smarter.
        </motion.p>

        <motion.button
        onClick={()=>navigate("/notes")}
                      type="button"
                      whileHover={{
                        scale: 1.07,
                      }}
                      whileTap={{
                        scale: 0.96,
                        rotateX: -4,
                        rotateY: 4,
                      }}
                      style={{ transformPerspective: 800 }}
                      className="group inline-flex items-center justify-center gap-3 whitespace-nowrap cursor-pointer bg-white hover:bg-slate-50 text-slate-900 text-base font-semibold py-3.5 px-7 rounded-xl border border-white/80 shadow-[0_6px_20px_rgba(0,0,0,0.28)] hover:shadow-[0_10px_28px_rgba(56,189,248,0.28)] transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#102B50]"
                    >
                      <span>Get Started</span>
                    </motion.button>



        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        whileHover={{ y: -12, rotateX: 8, rotateY: -8, scale: 1.05 }}
        className="flex flex-col items-center justify-center rounded-2xl bg-clip-padding p-0 sm:p-2 bg-transparent"
        style={{ transformStyle: "preserve-3d", transformPerspective: 1000 }}
      >

      <div className="w-full flex justify-center">
      <img
        src={img}
        alt="img"
        className="w-full max-w-2xl h-auto object-contain scale-105 lg:scale-110"
        style={{ transform: "translateZ(35px)" }}
      />
      </div>

      </motion.div>

      </section>



      {/*bottom*/}
      <section className="w-full py-8 lg:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6  bg-clip-padding  p-6 sm:p-8 ">
        <Feature icon="📘" title="Exam Notes" description="High-yield exam-oriented notes with revision points." />
        <Feature icon="📂" title="Project Notes" description="Structured documentation, summaries, and architecture notes for your projects." />
        <Feature icon="📊" title="Diagrams & Flowcharts" description="Auto-generated visual flowcharts and diagrams to simplify complex topics." />
        <Feature icon="📄" title="PDF Download" description="Export clean, print-ready PDFs of your notes and diagrams in one click." />
      </section>
      
      <Footer/>

    </div>
  )
}

function Feature({ icon, title, description }) {
  return (
    <motion.div
      whileHover={{ y: -8, rotateX: 4, rotateY: -4, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 350, damping: 18 }}
      style={{ transformStyle: "preserve-3d", transformPerspective: 800 }}
      className="group relative h-full overflow-hidden bg-white/10 rounded-2xl bg-clip-padding backdrop-filter backdrop-blur-xl border border-white/20 p-6 lg:p-7 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] hover:border-cyan-300/40 hover:shadow-[0_12px_36px_rgba(56,189,248,0.2)] transition-colors duration-300 flex flex-col items-start justify-center text-left"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
      <div className="relative z-10 text-4xl leading-none mb-4">{icon}</div>
      <h3 className="relative z-10 text-lg lg:text-xl font-semibold text-white mb-2">
        {title}
      </h3>
      <p className="relative z-10 text-sm lg:text-base text-blue-100/80 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

export default HomePage