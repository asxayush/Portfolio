import React from 'react'
import Nav from '../components/Nav'
import { Card, CardDescription, CardHeader } from '@/components/ui/card'
import ProfileCard from '@/components/ProfileCard'
import { motion } from "motion/react";
import Skills from '@/components/Skills';

function Home() {
    return (
        <div className='h-screen min-w-0 bg-accent-500 backdrop-blur-sm'>
            <Nav />

            <main className='mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 pt-16 pb-8 md:flex-row'>
                {/* Left */}
                <div className='flex-1'>
                    <h1 className='font-sans text-5xl'>Hello, I'm Ayush...</h1>
                    <h2 className='mt-3 font-sans text-2xl'>Full Stack Developer</h2>
                    <h3 className='mt-4 max-w-md font-sans text-base leading-relaxed text-[#A1A1AA]'>
                        I build full-stack web apps with the MERN stack and ship them live.
                    </h3>

                    <motion.a
                        href="/Ayush_Resume.pdf"
                        download="Ayush_Resume.pdf"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        className="mt-6 inline-block rounded-lg bg-[#7AA2F7] px-5 py-2.5 text-sm font-medium text-[#121214]"
                    >
                        Download CV
                    </motion.a>
                </div>

                {/* Right */}
                <div className='flex-1'>
                    <ProfileCard />
                </div>

               
            </main>
            <div>
                <Skills />
            </div>


        </div>
    )
}

export default Home