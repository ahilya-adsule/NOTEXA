import { motion } from "motion/react";
import logo from "../assets/notexa-logo-header-white-text.png";
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { serverUrl } from '../App';
import { setUserData } from '../redux/userSlice';

function Footer() {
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="w-full bg-white/10 rounded-2xl bg-clip-padding backdrop-filter backdrop-blur-xl border border-white/20 px-6 py-6 sm:px-8 sm:py-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] text-white"
    >
    <div className='grid grid-cols-1 sm:grid-cols-3 gap-8 items-start'>
    <motion.div
      whileHover={{ y: -6, rotateX: 4, rotateY: -4, scale: 1.02 }}
      className="flex flex-col items-start gap-3"
      style={{ transformStyle: "preserve-3d", transformPerspective: 800 }}
    >
    <div
      className="flex items-center gap-3"
      style={{ transform: "translateZ(20px)" }}
    >
    <img src={logo} alt="logo" className="h-14 w-auto object-contain" />

    </div>
    <p className="text-sm text-blue-100/75 leading-relaxed max-w-xs">
      NOTEXA helps students and developers generate exam-ready notes, flowcharts, and clean PDFs in seconds using AI.
    </p>

    </motion.div>
    <div className='text-center'>
    <h1 className="text-sm font-semibold uppercase tracking-wider text-white/90 mb-3 text-center">
        Quick Links
    </h1>
    <ul className='text-center'>
        <li onClick={()=>navigate("/notes")} className="text-sm text-blue-100/75 hover:text-cyan-300 cursor-pointer transition-colors duration-200 py-1">
        Notes
        </li>
        <li onClick={()=>navigate("/history")} className="text-sm text-blue-100/75 hover:text-cyan-300 cursor-pointer transition-colors duration-200 py-1">
        History
        </li>
        <li onClick={()=>navigate("/pricing")} className="text-sm text-blue-100/75 hover:text-cyan-300 cursor-pointer transition-colors duration-200 py-1">
        Add Credits
        </li>
    </ul>
    </div>

    <div className='text-center'>
        <h1 className="text-sm font-semibold uppercase tracking-wider text-white/90 mb-3 text-center">
        Support & Account
    </h1>
    <ul className='text-center'>
        <li onClick={()=>navigate("/auth")} className="text-sm text-blue-100/75 hover:text-cyan-300 cursor-pointer transition-colors duration-200 py-1">
        SignIn
        </li>
        <li onClick={handleSignOut} className="text-sm text-red-400/75 hover:text-red-300 cursor-pointer transition-colors duration-200 py-1">
        SignOut
        </li>
        <li  className="text-sm text-blue-100/75 hover:text-cyan-300 cursor-pointer transition-colors duration-200 py-1">
        <a href="mailto:ahilyaadsule9370@gmail.com">ahilyaadsule9370@gmail.com</a>
        </li>
    </ul>
    </div>
    </div>
    <div className="mt-6 pt-5 border-t border-white/10 text-center">
      <p className="text-xs text-blue-100/60">
        &copy; {new Date().getFullYear()} NOTEXA. All rights reserved.
      </p>
    </div>

    </motion.div>
  )
}

export default Footer