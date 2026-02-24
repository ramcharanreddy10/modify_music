import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import Cookies from 'js-cookie'
import SiderBar from '../SiderBarPage/SiderBar'

const Albums = () => {
  const { albumId } = useParams()
  const navigate = useNavigate()

  const [searchInput, setSearchInput] = useState('');
  const [albumsData, setAlbumsData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const handleLogOut = () => {
    Cookies.remove('jwt_token')
    navigate('/', { replace: true })
  }
  function handleInput(event) {
    setSearchInput(event.target.value);
  }

  // Filter tracks by search input, handle null/undefined states
  const filteredTracks = albumsData && albumsData.tracks && albumsData.tracks.items
    ? albumsData.tracks.items.filter((item) =>
        (item.name || '').toLowerCase().includes(searchInput.toLowerCase())
      )
    : [];

  useEffect(() => {
    const fetchPlaylist = async () => {
  try {
    setIsLoading(true)
    const jwtToken = Cookies.get('jwt_token')
    console.log(jwtToken)
    const response = await fetch(`https://apis2.ccbp.in/spotify-clone/album-details/${albumId}`, {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    })

    if (!response.ok) {
      throw new Error('Failed to fetch playlist data')
    }

    const data = await response.json()
    setAlbumsData(data)
    setIsLoading(false)
  } catch (err) {
    console.error("Fetch error:", err)
    setError(err.message)
    setIsLoading(false)
  }
}


    fetchPlaylist()
  }, [albumId])

  if (isLoading) {
    return <h1 className='text-5xl text-white font-serif text-center mt-20'>Loading...</h1>
  }

  if (error) {
    return <h1 className='text-xl text-red-500 text-center mt-20'>Error: {error}</h1>
  }

  return (
    <nav className='min-h-screen w-full bg-black'>
      <div className='flex flex-row items-center shadow-xl p-3 sticky top-0 z-50 h-20'>
        <Link to="/premium" className="mr-8">
          <img
            src='https://w0.peakpx.com/wallpaper/601/350/HD-wallpaper-spotify-black-white.jpg'
            alt='app-logo'
            className='w-14 h-14 object-cover rounded-full cursor-pointer'
          />
        </Link>
        <Link to="/home" className="mr-8">
          <img
            src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaiYgytQqMHFGONbKnszTrP-G_eeJeF4ne-Q&s'
            alt='home-logo'
            className='w-9 h-9 object-contain cursor-pointer'
          />
        </Link>
        <input
          type='search'
          placeholder='What Do You Want To Play?'
          onChange={handleInput}
          value={searchInput}
          className='border-white text-white w-1/3 bg-[#1F1F1F] p-3 rounded mx-10'
        />

        <button className='bg-white ml-auto mr-10 rounded-xl px-5 py-2 text-xl font-semibold hover:scale-105 cursor-pointer' onClick={handleLogOut}>
          Log out
        </button>
      </div>

      <main className='flex flex-row gap-3'>
        <SiderBar />

        <div className='bg-[#1F1F1F] w-full rounded-lg shadow-2xl p-10'>
          <div className='flex items-center gap-8 mb-10'>
            <img
              src={albumsData?.images?.[0]?.url}
              alt={albumsData?.name}
              className='w-60 h-60 object-cover rounded-lg'
            />
            <div>
              <h1 className='text-white text-5xl font-bold'>{albumsData?.name}</h1>
              {albumsData?.description && <p className='text-gray-300 mt-4'>{albumsData.description}</p>}
              {albumsData?.followers?.total !== undefined && (
                <p className='text-sm text-gray-400 mt-2'>{albumsData.followers.total.toLocaleString()} followers</p>
              )}
            </div>
          </div>

          <div className='grid grid-cols-1 gap-5'>
            {filteredTracks.length > 0 ? (
              filteredTracks.map((item, index) => (
                <div key={item.id || index} className='bg-black p-4 rounded-lg shadow-2xl hover:bg-gray-900 transition-all cursor-pointer hover:scale-105'>
                  <h3 className='text-white text-lg font-semibold'>{item.name}</h3>
                  <p className='text-gray-400 text-sm'>
                    {Array.isArray(item.artists) ? item.artists.map(artist => artist.name).join(', ') : ''}
                  </p>
                  {item.preview_url ? (
                      <audio controls className="mt-2 ml-150"> 
                        <source src={item.preview_url} type="audio/mpeg" />
                        Your browser does not support the audio element.
                      </audio>
                    ) : (
                      <p className='text-gray-500 ml-170 text-xs'>No preview available</p>
                    )}
                    {item.external_urls?.spotify && (
                      <a
                        href={item.external_urls.spotify}
                        target="_blank"
                        rel="noopener noreferrer"
                        className='text-green-400 underline text-sm hover:text-green-300'
                      >
                        Open in Spotify ↗
                      </a>
                    )}
                </div>
              ))
            ) : (
              <p className='text-gray-400 text-center'>No tracks found.</p>
            )}
          </div>
        </div>
      </main>
    </nav>
  )
}

export default Albums