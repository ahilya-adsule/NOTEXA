import axios from "axios";
import { AnimatePresence, motion } from "motion/react";
import { useDispatch, useSelector } from "react-redux";
import notexaLogo from "../assets/notexa-logo-header-white-text.png";
import { useState } from "react";
import {serverUrl} from '../App'
import { useNavigate } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { setUserData } from "../redux/userSlice";

function Navbar({ onMenuClick }) {
  const { userData } = useSelector((state) => state.user);
  const credits = userData?.credits ?? 0;
  const[showCredits, setShowCredits]=useState(false)
  const[showProfile, setShowProfile]=useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const handleSignOut= async()=>{
    try{
      await axios.post(serverUrl+ "/api/auth/logout", {}, {withCredentials:true})
      dispatch(setUserData(null))
      navigate("/auth")
    }catch(error){
      console.log(error)
    }  
  }
  
  return (
    <motion.div
     initial={{ opacity: 0, y: -50 }}
     animate={{ opacity: 1, y: 0 }}
     transition={{ duration: 1.5 }}
     className="relative z-50 w-full flex items-center justify-between bg-white/10 rounded-2xl bg-clip-padding backdrop-filter backdrop-blur-xl border border-white/20 px-4 py-3 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
         
      <div className="flex items-center gap-3">
        <img
          src={notexaLogo}
          alt="NOTEXA"
          className="h-14 w-auto object-contain -my-2 -ml-2.5"
        />
      </div>

      <div className="flex items-center gap-4 sm:gap-6 relative">
        {onMenuClick && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white cursor-pointer transition-colors"
            aria-label="Open notes sidebar"
          >
            <GiHamburgerMenu className="text-lg" />
          </motion.button>
        )}

        <div className="relative">

          <motion.div 
          onClick={()=>{setShowCredits(!showCredits);setShowProfile(false)}}
          whileHover={{scale:1.07}}
          whileTap={{scale:0.97}} 
          className="flex items-center gap-2 px-2 py-1 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-md text-white text-sm font-medium shadow-[0_4px_16px_rgba(0,0,0,0.2)] cursor-pointer transition-colors">
          <span className="text-xl">💎</span>
          <span>{credits}</span>
          <motion.span whileHover={{scale:1.07}}
          whileTap={{scale:0.97}}
          className="ml-2 h-5 w-5 flex items-center justify-center rounded-full bg-white text-slate-900 font-bold shadow-sm hover:bg-slate-100 transition-colors" >
            +
          </motion.span>

          </motion.div>
          <AnimatePresence>
            {showCredits && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 10, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="absolute right-[-50px] mt-4 w-64 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-white/20 p-4 shadow-[0_8px_32px_0_rgba(0,0,0,0.45)] text-white z-50"
              >
              <h4 className="text-sm font-semibold tracking-wide text-white mb-1">BUY Credits</h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">Use credits to generate AI notes, diagrams & PDFs.</p>
              <button onClick={() => {setShowCredits(false);navigate("/pricing")}} className="w-full py-2 px-3 rounded-xl bg-white text-slate-900 text-xs font-semibold hover:bg-slate-100 active:scale-[0.98] transition-all cursor-pointer shadow-sm">
              Buy More Credits</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>




        <div className="relative">

          <motion.div 
          onClick={()=>{setShowProfile(!showProfile);setShowCredits(false)}}
          whileHover={{scale:1.1}}
          whileTap={{scale:0.97}} 
          className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-md text-white text-sm font-medium shadow-[0_4px_16px_rgba(0,0,0,0.2)] cursor-pointer transition-colors">
          <span className="text-lg">{userData?.name?.slice(0,1).toUpperCase()}</span>
          
          

          </motion.div>
          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 10, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-3 w-64 rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-white/20 p-4 shadow-[0_8px_32px_0_rgba(0,0,0,0.45)] text-white z-50"
              >
              <MenuItem text="History" onClick={()=>{setShowProfile(false);navigate("/history")}} />
              <div className="h=px bg-white/10 mx-3" />
              <MenuItem text="Sign Out" red onClick={handleSignOut} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>




        
        
      </div>
    
    </motion.div>
  )
}

function MenuItem ({onClick, text, red}){
  return(
    <div
      onClick={onClick}
      className={`w-full px-3 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
        red
          ? "text-red-400 hover:bg-red-500/15 hover:text-red-300"
          : "text-slate-200 hover:bg-white/10 hover:text-white"
      }`}
    >
      {text}
    </div>
  )
}

export default Navbar