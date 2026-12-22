import { motion } from "motion/react";
import notexaLogo from "../assets/notexa-logo-header-white-text.png";
import { FcGoogle } from "react-icons/fc";
import { auth , provider} from "../utils/fireBase";
import { signInWithPopup } from "firebase/auth";
import axios from "axios";
import { serverUrl } from "../App";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

function Auth() {
    const dispatch = useDispatch();
    const handleGoogleAuth = async () => {
      
        try {
            const response = await signInWithPopup(auth, provider);
            const user = response.user
            const name = user.displayName
            const email = user.email
            const result = await axios.post(serverUrl + "/api/auth/google",{name, email},{
                withCredentials:true
            })
            
            dispatch(setUserData(result.data))


        } catch (error) {
            console.error("Error during Google authentication:", error);
        }
    };
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-notexa-premium text-white px-8 sm:px-14 lg:px-24 xl:px-32 py-6 lg:py-8">
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        className="w-full bg-white/10 rounded-2xl bg-clip-padding backdrop-filter backdrop-blur-xl border border-white/20 px-4 py-3 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]"
      >
        <h1 className="flex items-center">
          <img
            src={notexaLogo}
            alt="NOTEXA"
            className="h-14 w-auto object-contain -my-2 -ml-2.5"
          />
        </h1>

        
      </motion.header>

      <main className="flex-1 w-full py-8 lg:py-10 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5 }}
          className="flex flex-col items-start justify-center"
        >
            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold leading-tight tracking-tight text-white mb-8">
              Your Syllabus, <br />
              <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                Decoded by AI.
              </span>
            </h1>
            <motion.button
              type="button"
              whileHover={{
                y: -3,
                rotateX: 4,
                rotateY: -4,
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.96,
                rotateX: -4,
                rotateY: 4,
              }}
              transition={{
                type: "spring",
                stiffness: 350,
                damping: 18,
              }}
              style={{ transformPerspective: 800 }}
              onClick={handleGoogleAuth}
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap cursor-pointer bg-white hover:bg-slate-50 text-slate-900 text-base font-semibold py-3.5 px-7 rounded-xl border border-white/80 shadow-[0_6px_20px_rgba(0,0,0,0.28)] hover:shadow-[0_10px_28px_rgba(56,189,248,0.28)] transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#102B50]"
            >
              <FcGoogle size={22} className="shrink-0 transition-transform duration-200 group-hover:scale-110" />
              <span>Continue with Google</span>
            </motion.button>
            <p className="mt-7 max-w-xl text-base lg:text-lg leading-relaxed text-blue-100/90">
              New here? Grab{" "}
              <span className="line-through text-blue-200/50 decoration-blue-200/60">
                50
              </span>{" "}
              <span className="font-semibold text-cyan-300">
                100 free credits
              </span>{" "}
              to create exam notes, project notes, charts, and download clean
              PDFs — instantly using AI.
            </p>
            <p className="mt-3.5 text-sm text-blue-200/60">
              No credit card required · Upgrade anytime for more credits ·
              Instant access
            </p>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5 }}
          className="w-full grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6"
        >
          <div className="sm:col-span-2">
            <Feature
              icon="🎁"
              title="100 Free Credits"
              description="Start with 100 free credits to generate notes without paying."
            />
          </div>
          <Feature
            icon="📝"
            title="Exam Notes"
            description="High-yield, revision-ready exam-oriented notes."
          />
          <Feature
            icon="📁"
            title="Project Notes"
            description="Well-structured documentation for assignments & projects."
          />
          <Feature
            icon="📊"
            title="Charts & Graphs"
            description="Auto-generated diagrams, charts and flow graphs."
          />
          <Feature
            icon="⬇️"
            title="Free PDF Download"
            description="Download clean, printable PDFs instantly."
          />
        </motion.div>
      </main>
    </div>
  );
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
export default Auth

