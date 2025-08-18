import React from 'react'
import C from '../assets/c.jpg'
import Java from '../assets/java.png'
import Javascript from '../assets/javascript.png'
import Html from '../assets/html.png'
import Css from '../assets/css.png'
import tailwind from '../assets/tailwind.png'
import react from '../assets/react.png'

const Skills = () => {
    return (
        <div id='skills' className='flex flex-col items-center gap-10  text-white text-2xl font-bold text-center -mt-32 pb-48' style={{ textShadow: '3px 2px 2px orange' }}>
            <h1 className='text-center text-4xl font-bold mt-24 mb-14' style={{ display: 'block', color: 'white', textShadow: '4px 2px 2px blue' }}>Skills</h1>
            <div className='flex flex-col justify-evenly items-center gap-10'>
                <div className='flex w-[80vw] justify-evenly'>
                    <div className='flex flex-col justify-evenly items-center gap-3'>
                        <img src={C} alt="C logo" className='w-[7vw] h-[80px]' />
                        <h1>C</h1>
                    </div>
                    <div className='flex flex-col justify-evenly items-center gap-3'>
                        <img src={Java} alt="Java logo" className='w-[7vw]' />
                        <h1>Java</h1>
                    </div>
                    <div className='flex flex-col justify-evenly items-center gap-3'>
                        <img src={Javascript} alt="JavaScript logo" className='w-[7vw]' />
                        <h1>JavaScript</h1>
                    </div>
                    <div className='flex flex-col justify-evenly items-center gap-3'>
                        <img src={Html} alt="Html logo" className='w-[7vw]' />
                        <h1>Html</h1>
                    </div>
                </div>
                <div className='flex w-[80vw] justify-evenly'>
                    <div className='flex flex-col justify-evenly items-center gap-3'>
                        <img src={Css} alt="CSS logo" className='w-[7vw]' />
                        <h1>Vanilla CSS</h1>
                    </div>
                    <div className='flex flex-col justify-evenly items-center gap-3'>
                        <img src={tailwind} alt="Tailwind CSS logo" className='w-[7vw]' />
                        <h1>Tailwind CSS</h1>
                    </div>
                    <div className='flex flex-col justify-evenly items-center gap-3'>
                        <img src={react} alt="React logo" className='w-[7vw]' />
                        <h1>React</h1>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Skills