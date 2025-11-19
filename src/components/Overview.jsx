import React from 'react'
import { motion } from 'framer-motion'
import CountUp from "react-countup";
import img from '../assets/images/Group 20.png'

const Overview = () => {
    return (
        <div id='overview' className="my-12 w-[90%] mx-auto">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
            >
                <div className="text-3xl sm:text-4xl md:text-5xl font-semibold text-center leading-snug">
                    We are a global, boutique real
                </div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-semibold text-center leading-snug">
                    estate brokerage
                </div>
            </motion.div>

            {/* Main Content Grid */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8 }}
                className="grid grid-cols-1 md:grid-cols-2 mt-10 gap-8 md:gap-5 items-center">

                {/* Left Content */}
                <div className="flex flex-col justify-center gap-5">
                    <div className="text-2xl sm:text-3xl font-bold">
                        The Transfer of Real Estate
                    </div>

                    <div className="text-sm sm:text-base text-gray-700 leading-relaxed">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam earum dolorem
                        illum quod deserunt distinctio ipsa iure porro nihil. Magni illum voluptatibus
                        aliquam doloremque, ullam odio corrupti aut, ducimus, vitae voluptatum eos!
                        Aliquid in, praesentium impedit doloribus nihil accusamus amet aut minima
                        corporis. Quisquam molestias deleniti enim vero corrupti rem!
                    </div>

                    {/* Stats Section */}
                    <div className="flex flex-wrap gap-8 sm:gap-12 mt-4">

                        <div className="flex flex-col">
                            <div className="text-3xl sm:text-4xl font-bold">
                                <CountUp start={0} end={120} duration={0.8} />+
                            </div>
                            <div className="text-gray-600">Customers</div>
                        </div>

                        <div className="flex flex-col">
                            <div className="text-3xl sm:text-4xl font-bold">
                                <CountUp start={0} end={12} duration={0.8} />+
                            </div>
                            <div className="text-gray-600">Offices</div>
                        </div>

                        <div className="flex flex-col">
                            <div className="text-3xl sm:text-4xl font-bold">
                                <CountUp start={0} end={60} duration={0.8} />+
                            </div>
                            <div className="text-gray-600">Team Members</div>
                        </div>

                    </div>
                </div>

                {/* Right Image */}
                <div className="flex justify-center">
                    <img
                        src={img}
                        alt="Overview"
                        className="w-full max-w-[500px] h-auto rounded-md object-contain"
                    />
                </div>

            </motion.div>
        </div>
    )
}

export default Overview
