import React from 'react'
import MyPhoto2 from '../assets/myphoto2.jpg'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';



const AboutMe = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
        });
    }, []);

    return (
        // <div id='about' className='flex w-full py-36'>
        <div id='about' className='flex md:flex-col w-full min-h-screen py-32 mt-10'>
            <h1 className='text-center text-4xl font-bold mb-16 -mt-24 ' style={{ display: 'block', color: 'white', textShadow: '4px 2px 2px blue' }}>About Me</h1>
            <div className='flex mt-7'>
                <div className='w-[40vw] flex justify-center' data-aos="fade-right">
                    <img src={MyPhoto2} alt="MyPhoto" className='w-[40%] rounded-3xl shadow-xl shadow-white ' />
                </div>
                <div className='w-[60vw] text-center flex justify-center' data-aos="fade-left">
                    <h4 className='text-[18px] text-white mx-20 ' style={{ textShadow: '1px 2px 2px yellow' }}>I am an enthusiastic Computer Science Engineering student with a strong interest in web development, IoT, and innovative projects. I enjoy exploring new technologies, problem-solving, and building creative solutions. Over time, I have gained experience in C, Java programming, as well as working with ESP32 and cloud integration platforms like ThingsBoard. I believe in continuous learning and improving myself every day. Apart from coding, I also love working on technical projects such as smart devices and automotive systems. My goal is to become a skilled developer who can contribute to impactful and meaningful solutions.</h4>
                </div>
            </div>
        </div>
    )
}

export default AboutMe