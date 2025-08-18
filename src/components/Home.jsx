import React from 'react'
import Developer from '../assets/developer.jpg'

function Home() {
    return (
        <div id='home' className='flex flex-col pt-32'>
            <div className='flex justify-center '>
                <h1 className='text-center text-4xl font-bold -mt-4 mb-5' style={{ display: 'block', color: 'white', textShadow : '4px 2px 2px blue' }}>Home</h1>
            </div>
            <div className='flex'>
                <div className='w-[50vw] flex flex-col justify-center my-16 text-center'>
                    <h1 className='text-4xl text-white my-12 font-medium'>
                        Hi, I am <span className='text-orange-400 font-bold'>Parth Vaish</span>
                    </h1>
                    <h3 className='text-fuchsia-400 text-2xl font-medium -mt-5 px-7' style={{ textShadow: '1px 2px 2px yellow' }}>
                        I'm a Frontend Developer. I often make frontend websites using React JS framework.
                        I use Tailwind CSS for fast styling.
                    </h3>
                </div>
                <div className='w-[50vw] flex justify-center'>
                    <img
                        src={Developer}
                        alt="Parth Vaish - Frontend Developer"
                        className='w-[50%] my-20 rounded-full border-4 border-yellow-300 p-2 shadow-lg shadow-white/50'
                    />
                </div>
            </div>
        </div>
    )
}

export default Home
