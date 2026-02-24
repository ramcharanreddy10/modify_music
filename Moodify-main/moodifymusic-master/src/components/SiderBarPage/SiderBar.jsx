import React from 'react'
import { Link } from 'react-router-dom'


const SiderBar = () => {
  return (
    <div className='text-white bg-[#1F1F1F] p-6 shadow-2xl rounded-lg ml-2 font-sans h-[55%] md:sticky md:top-20'>
      <div className='flex flex-row justify-between'>
        <h1 className='text-2xl font-semibold'>Your Library</h1>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 mt-1 cursor-wait">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
      </div>
      <aside className='bg-gradient-to-b from-[#2a2a2a] via-[#1c1c1c] to-black mt-10 p-4 flex flex-col justify-evenly gap-2 rounded-lg shadow-lg'>
        <h1 className='hidden md:block text-white font-bold text-xl'>Browse Your Fav Genres</h1>
        <p className='text-white font-bold text-md'>It's easy, we will help you</p>
        <Link to='/genres'>
            <button className='bg-white rounded-2xl font-bold text-black p-2 cursor-pointer w-full'>Browse Genres</button>
        </Link>
      </aside>
      <aside className='bg-gradient-to-b from-[#2a2a2a] via-[#1c1c1c] to-black mt-15 p-4 flex flex-col justify-evenly gap-2 rounded-lg shadow-lg'>
        <h1 className='hidden md:block text-white font-bold text-xl'>Let's find some New Releases to follow</h1>
        <p className='text-white font-bold text-md'>We'll keep you updated on new Releases</p>
        <Link to='/newreleases'>
             <button className='bg-white rounded-2xl font-bold text-black p-2 cursor-pointer w-full'>Browse New Releases</button>
        </Link>
      </aside><br/><br/>
      <hr/><br/>
      <aside className='flex flex-col gap-5'>
        <div className='flex flex-row space-x-10 cursor-pointer hover:scale-x-105'>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
            </svg>
            <Link to='/likedsongs'>
                <h1>Liked Songs</h1>
            </Link>
        </div>
        <div className='flex flex-row space-x-10 cursor-pointer hover:scale-x-105'>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
          </svg>
          <Link to='/customplaylists'>
              <h1>Add Playlists</h1>
          </Link>
        </div>
        <div className='flex flex-row space-x-8 rounded-md bg-white text-black p-2 cursor-not-allowed hover:scale-x-105 w-full'>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
          </svg>
          <button className='text-lg cursor-not-allowed'>English</button>
        </div>
      </aside>
    </div>
  )
}

export default SiderBar