import React from 'react'
import { motion } from 'framer-motion'
import project1 from "../assets/images/3d-rendering-house-model fgh.png"
import project2 from "../assets/images/3d-rendering-house-model jhg.png"
import project3 from "../assets/images/3d-rendering-isometric-fdgdf 1.png"

const Projects = () => {
    return (
        <div id='projects' className="p-4 md:p-8">

            <motion.div
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
            >
                <div className="text-lg md:text-xl text-gray-600">Best Project of the Years</div>
                <div className="text-3xl md:text-5xl font-bold mb-6">Our Recent Projects</div>
            </motion.div>

            {/* Project Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {/* Card 1 */}
                <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5 }}
                    className="rounded-lg shadow-sm hover:shadow-md transition bg-white p-3">
                    <div className='flex justify-center items-center'>
                        <img src={project1} alt="Project 1" className="rounded-lg  object-cover" />

                    </div>

                    <div className="flex flex-col gap-2 mt-3">
                        <div className="text-center text-lg font-semibold">Sai Villa, Pune</div>

                        <div className="flex justify-around text-gray-700">
                            <span>5 Rooms</span>
                            <span>4,500 sq ft</span>
                        </div>

                        <div className="text-center font-semibold text-xl">
                            <span>₹</span> 60,00,000
                        </div>
                    </div>
                </motion.div>

                {/* Card 2 */}
                <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5 }}
                    className="rounded-lg shadow-sm hover:shadow-md transition bg-white p-3">
                    <div className='flex justify-center items-center'>
                        <img src={project2} alt="Project 2" className="rounded-lg object-cover" />

                    </div>

                    <div className="flex flex-col gap-2 mt-3">
                        <div className="text-center text-lg font-semibold">Elite Apartments, Nagpur</div>

                        <div className="flex justify-around text-gray-700">
                            <span>6 Rooms</span>
                            <span>3,000 sq ft</span>
                        </div>

                        <div className="text-center font-semibold text-xl">
                            <span>₹</span> 40,00,000
                        </div>
                    </div>
                </motion.div>

                {/* Card 3 */}
                <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5 }}
                    className="rounded-lg shadow-sm hover:shadow-md transition bg-white p-3">
                    <div className='flex justify-center items-center'>
                        <img src={project3} alt="Project 3" className="rounded-lg object-cover" />
                    </div>

                    <div className="flex flex-col gap-2 mt-3">
                        <div className="text-center text-lg font-semibold">Galaxy Apartment, Amravati</div>

                        <div className="flex justify-around text-gray-700">
                            <span>5 Rooms</span>
                            <span>3,500 sq ft</span>
                        </div>

                        <div className="text-center font-semibold text-xl">
                            <span>₹</span> 25,00,000
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    )
}

export default Projects
