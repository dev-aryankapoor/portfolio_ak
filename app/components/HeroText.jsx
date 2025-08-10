'use client'
import { FlipWords } from "./FlipWords";
import { motion } from "motion/react";


const HeroText = () => {
    const words = ['Secure', 'Modern', 'Scalable', 'Beautiful']
    const varients = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0 }
    }
  return (
    <div className="z-10 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text">
        {/* Dekstop View */}
        <div className="hidden md:flex flex-col c-space">
            <motion.h1 
            className="text-4xl font-medium"
            variants={varients}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1 }}
            >Hi, I'm Aryan Kapoor</motion.h1>
            {/* can add animation to name */}
            <div className="flex flex-col items-start">
                <motion.p 
                variants={varients}
                initial="hidden"
                animate="visible"
                transition={{ delay: 1.2 }}
                className="text-5xl font-medium text-neutral-300">
                    A Developer <br /> Dedicated to Crafting
                </motion.p>
                <motion.div
                variants={varients}
                initial="hidden"
                animate="visible"
                transition={{ delay: 1.5 }}
                >
                    <FlipWords words={words} className='font-bold text-white text-7xl' />
                </motion.div>
                <motion.p
                variants={varients}
                initial="hidden"
                animate="visible"
                transition={{ delay: 1.8 }}
                className="text-4xl font-medium text-neutral-300">
                    Web Solutions
                </motion.p>
            </div>
        </div>
        {/* Mobile View  */}
        <div className="flex flex-col md:hidden space-y-6">
            <h1 className="text-4xl font-medium">Hi, I'm Aryan</h1>
            <div>
                <p className="text-5xl font-black text-neutral-300">
                    Building
                </p>
                <div>
                    <FlipWords words={words} className='font-black text-white text-6xl' />
                </div>
                <p className="text-4xl font-black text-neutral-300">
                    Web Applications
                </p>
            </div>
        </div>
    </div>
  )
}

export default HeroText