import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SiderBar from '../SiderBarPage/SiderBar';
import Cookies from 'js-cookie';
import Playlist from '../PlaylistPage/Playlist';
import Footer from '../FooterPage/Footer';
const Home = () => {
  const [searchInput, setSearchInput] = useState('');
  const navigate = useNavigate()

  function handleInput(event) {
    setSearchInput(event.target.value);
  }

  function handleLogOut() {
    Cookies.remove('jwt_token')
    navigate('/',{replace:true})
  }


  return (
    <nav className='min-h-screen w-full bg-black'>
      <div className='flex flex-col md:flex-row items-center gap-4 shadow-xl px-4 py-3 sticky top-0 z-50 h-auto md:h-20 bg-black'>
          {/* App Logo */}
          <div className='block flex flex-row justify-around gap-25 items-center md:hidden'>
            <Link to='/premium'>
            <img
              src='https://w0.peakpx.com/wallpaper/601/350/HD-wallpaper-spotify-black-white.jpg'
              alt='app-logo'
              className='w-14 h-14 object-cover rounded-full cursor-pointer'
            />
          </Link>
            
          {/* Home Icon */}
          <Link to='/home'>
            <img
              src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaiYgytQqMHFGONbKnszTrP-G_eeJeF4ne-Q&s'
              alt='home-logo'
              className='w-9 h-9 object-contain cursor-pointer'
            />
          </Link>
            <button
            className='bg-white text-black font-semibold text-lg rounded-xl px-4 py-2 hover:scale-105 transition-all ml-auto'
            onClick={handleLogOut}
          >
            Log out
          </button>
          </div>
          <Link to='/premium'>
            <img
              src='https://w0.peakpx.com/wallpaper/601/350/HD-wallpaper-spotify-black-white.jpg'
              alt='app-logo'
              className='hidden md:block w-14 h-14 object-cover rounded-full cursor-pointer'
            />
          </Link>
      
          {/* Home Icon */}
          <Link to='/home'>
            <img
              src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaiYgytQqMHFGONbKnszTrP-G_eeJeF4ne-Q&s'
              alt='home-logo'
              className='hidden md:block w-9 h-9 object-contain cursor-pointer ml-auto'
            />
          </Link>
      
          {/* Search Bar */}
          <input
            type='search'
            placeholder='What Do You Want To Play?'
            onChange={handleInput}
            value={searchInput}
            className='border-white text-white w-full md:w-1/3 bg-[#1F1F1F] p-3 rounded ml-auto'
          />
      
          {/* Log Out Button */}
          <button
            className='hidden md:block bg-white text-black font-semibold text-lg rounded-xl px-4 py-2 hover:scale-105 transition-all ml-auto'
            onClick={handleLogOut}
          >
            Log out
          </button>
        </div>

      <main className='flex flex-col p-2 md:grid md:grid-cols-[1fr_2fr] gap-3 mr-2'>
        <SiderBar/>
        <Playlist searchInput={searchInput}/>
      </main>
      <Footer/>
    </nav>
  );
};

export default Home;
