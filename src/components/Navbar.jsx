import React from 'react'
import github from '../assets/image/github.png'

const Navbar = () => {
  return (
    <nav className='bg-slate-800  text-white '>
       <div className='flex justify-between items-center h-19 px-4 py-5 mx-auto'>
        <div className="logo font-bold text-2xl "> <span className='text-purple-700'>&lt;</span>Pass<span className='text-purple-500'>OP/ &gt;</span> </div>
      {/* <ul>
        <li className='flex gap-4'>
            <a  className="hover:font-bold" href="/">Home</a>
            <a  className="hover:font-bold" href="#">About</a>
            <a  className="hover:font-bold" href="#">Contact</a>
        </li>
      </ul> */}
      <button className='text-white bg-purple-700 my-5 rounded-full flex justify-between items-center ring-white ring-1' >
        
        <img  className="invert p-1" src={github} alt="github logo"/><span className='font-bold p-1'> <a href="https://www.github.com">GitHub</a></span>
      </button>
        </div>
    </nav>
  )
}

export default Navbar
