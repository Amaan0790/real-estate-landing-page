import React from 'react'
import logo from "../assets/images/Group 1.png"

const Header = () => {
    return (
        <div className="py-4 px-4">
            <div className="bg-gray-100 rounded-full py-3 px-5 flex justify-between items-center">


                <div className="flex items-center gap-2">
                    <img
                        src={logo}
                        alt="Company Logo"
                        className="w-8 h-8 md:w-10 md:h-10"
                    />
                    <div className="text-2xl md:text-3xl font-semibold">BUILD</div>
                </div>


                <div className="hidden md:flex justify-center items-center gap-6 text-lg">
                    <a href='#home'>Home</a>
                    <a href='#projects'>Projects</a>
                    <a href='#overview'>Overview</a>
                </div>


                <div>
                    <a href='#contactUs' className="border border-gray-400 rounded-full py-2 px-4 text-sm md:text-base">
                        Contact Us
                    </a>
                </div>

            </div>
        </div>
    )
}

export default Header
