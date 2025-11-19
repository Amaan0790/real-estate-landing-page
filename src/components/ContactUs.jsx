import React, { useState } from 'react'
import { motion } from "framer-motion";
import emailjs from '@emailjs/browser';
import Image from '../assets/images/3d-rendering-isometric-fdgdf 1.png'

const ContactUs = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");

    function onSubmit(e) {
        e.preventDefault();

        const templateParams = {
            name,
            email,
            phone,
            message,
        };

        emailjs
            .send(
                "service_muh9q6h",
                "template_nj2rqlp",
                templateParams,
                {
                    publicKey: "TLhV1noDXY32HGrtb",
                }
            )
            .then(
                () => {
                    alert("Message sent successfully!");

                    // Clear input fields
                    setName("");
                    setEmail("");
                    setPhone("");
                    setMessage("");
                },
                (error) => {
                    console.error("Failed to send message.", error);
                    alert("Failed to send message.");
                }
            );

        console.log("name", name, "email", email, "phone", phone, "message", message);

    }

    return (
        <div id='contactUs' className="p-4">
            <div className="bg-linear-to-r from-[#C1DEE8] to-[#FBD9B9] rounded-lg p-6 md:p-10">

                {/* Container */}
                <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                    {/* Left Side - Form */}
                    <motion.div
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="text-2xl md:text-3xl font-semibold mb-2">
                            Send Us a Message
                        </h3>
                        <p className="text-gray-700 mb-6">
                            Just contact us by dropping a message below.
                        </p>

                        <form className="flex flex-col gap-5" onSubmit={onSubmit}>

                            {/* Name */}
                            <div className="flex flex-col gap-1">
                                <label htmlFor="name" className="font-medium">Name</label>
                                <input
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    id="name"
                                    type="text"
                                    className="bg-white rounded-full px-4 h-11 outline-none"
                                    minLength={3}
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div className="flex flex-col gap-1">
                                <label htmlFor="email" className="font-medium">Email</label>
                                <input
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    id="email"
                                    type="email"
                                    className="bg-white rounded-full px-4 h-11 outline-none"
                                    required
                                />
                            </div>

                            {/* Phone */}
                            <div className="flex flex-col gap-1">
                                <label htmlFor="phone" className="font-medium">Phone</label>
                                <input
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    id="phone"
                                    type="tel"
                                    className="bg-white rounded-full px-4 h-11 outline-none"
                                    required
                                    minLength={10}
                                    maxLength={10}
                                />
                            </div>

                            {/* Message */}
                            <div className="flex flex-col gap-1">
                                <label htmlFor="message" className="font-medium">Message</label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    id="message"
                                    rows={5}
                                    className="bg-white rounded-xl px-4 py-2 outline-none resize-none"
                                    minLength={10}
                                ></textarea>
                            </div>

                            <div>
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    type='submit'
                                    className='border border-black bg-stone-700 text-white py-3 px-3 rounded-full'
                                >Send Message
                                </motion.button>
                            </div>

                        </form>
                    </motion.div>

                    {/* Right Side - Image */}
                    <motion.div
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5 }}
                        className="flex justify-center md:justify-end">
                        <img
                            src={Image}
                            alt="Building"
                            className="w-full max-w-[450px] md:max-w-[600px] h-auto"
                        />
                    </motion.div>

                </div>
            </div>
        </div>
    )
}

export default ContactUs
