import React from 'react'
import Login from './components/LoginPage/Login.jsx'
import Home from './components/HomePage/Home.jsx'
import Playlist from './components/PlaylistPage/Playlist.jsx'
import Premium from './components/PremiumPage/Premium.jsx'
import { Route,Routes } from 'react-router-dom'
import LikedSongs from './components/LikedSongPage/LikeSong.jsx'
import Genres from './components/GenresPage/Genres.jsx'
import PlaylistDetails from './components/PlaylistDetails/PlaylistDetails.jsx'
import GenresDetails from './components/GenresDetailsPage/GenresDetails.jsx'
import NewReleases from './components/NewReleasePage/NewRelease.jsx'
import Albums from './components/AlbumsPage/Albums.jsx'
import { PaginationContextProvider } from './components/UseContext/Pagination.jsx'
import YourPlaylists from './components/YourPlaylists/YourPlaylists.jsx'

const App = () => {
  return (
    <PaginationContextProvider>
      <Routes>
      <Route path='/' element={<Login/>} />
      <Route path='/home' element={<Home/>} />
      <Route path='/playlist' element={<Playlist/>} />
      <Route path='/customplaylists' element={<YourPlaylists/>}/>
      <Route path='/newreleases' element={<NewReleases/>}/>
      <Route path='/likedsongs' element={<LikedSongs/>} />
      <Route path='/premium' element={<Premium/>} />
      <Route path='/genres' element={<Genres/>} />
      <Route path='/home/:playlistId' element={<PlaylistDetails/>}/>
      <Route path='/genres/:categoryId' element={<GenresDetails/>} />
      <Route path='/newreleases/:albumsId' element={<Albums/>} />
    </Routes>
    </PaginationContextProvider>
  )
}

export default App