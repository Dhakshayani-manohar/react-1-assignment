import React from 'react'
import { navlinks } from '../data/navbardata.js'

function Navbar() {
    return (
        <nav className='bg-blue-400 text-black shadow-lg p-4'>
            <div className='  px-4 flex items-center justify-between'>
                <a href='#' className='font-bold text-2xl text-amber-200 ms-4'>L-O-G-O</a>

                <input type="text" placeholder="Search products" className='w-150 h-10 border-0 my-auto ms-4 rounded-full p-4 bg-gray-200 text-black font-semibold text-center focus:outline-none focus:ring-2 focus:ring-blue-500' />
                <div>
                    <ul className='flex gap-5 font-bold me-4'>
                        {/* <li><a href='#'>Home</a></li>
                   <li><a href='#'>Home</a></li>
                    <li><a href='#'>Home</a></li>
                     <li><a href='#'>Home</a></li> */}


                        {
                            navlinks.map((link) => (
                                <li key={link.id} className='hover:text-white'><a href={link.url}>{link.name}</a></li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </nav>


    )
}

export default Navbar
