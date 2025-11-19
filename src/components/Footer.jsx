import React from 'react'
import { motion } from 'framer-motion'

const Footer = () => {
    return (
        <footer className="bg-zinc-800 mt-10 rounded-t-xl py-6 sm:py-10 px-4 flex flex-col justify-center items-center text-center">

            <p className="text-white text-xl sm:text-2xl font-semibold">
                BUILD Infra Pvt Ltd
            </p>

            <p className="text-white mt-2 text-sm sm:text-base">
                Made with <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                >
                    🤍
                </motion.span> by Amaan
            </p>

        </footer>
    )
}

export default Footer
