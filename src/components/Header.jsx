import React from 'react'
import Myphoto from '../assets/myphoto.jpg'

const Header = () => {
  return (
    <div className='flex text-white justify-between items-center fixed top-0 left-0 w-full mt-4 bg-black z-20'>
        <img src={Myphoto} alt="Logo" className='w-12 ml-5 mt-2 rounded-full ' />
        <h1 className='py-4 text-3xl text-yellow-500 font-bold'>PORTFOLIO</h1>
        <ul className='flex gap-8 mr-11 text-[18px] font-semibold py-6' style={{textShadow : '4px 3px 3px green'}}>
            <li><a href="#home" className='hover:text-red-500'>Home</a></li>
            <li><a href="#about" className='hover:text-red-500'>About Me</a></li>
            <li><a href="#skills" className='hover:text-red-500'>Skills</a></li>
            <li>Projects</li>
        </ul>
    </div>
  )
}

export default Header