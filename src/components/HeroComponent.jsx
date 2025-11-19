import React from 'react'
import { motion } from 'framer-motion'
import heroImg from '../assets/images/Final ii 1.png'

const HeroComponent = () => {
    return (
        <div id='home' className="p-2">
            <div className="grid grid-cols-1 md:grid-cols-2 bg-linear-to-r from-[#C1DEE8] to-[#FBD9B9] p-4 rounded-lg">


                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="p-2 flex flex-col justify-center gap-4 md:gap-6">
                    <div className="text-lg md:text-xl font-medium">Welcome to</div>

                    <div className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
                        Manage Your Property
                    </div>

                    <div className="text-sm sm:text-base md:text-xl">
                        You will have everything nearby — supermarket, buses, station,
                        the Carmen neighbourhood, etc.
                    </div>
                </motion.div>


                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="p-2 flex justify-center items-center">
                    <img
                        src={heroImg}
                        alt="Building Image"
                        className="w-full max-w-[500px] md:max-w-full h-auto object-contain drop-shadow-md"
                    />
                </motion.div>

            </div>
        </div >
    )
}

export default HeroComponent
