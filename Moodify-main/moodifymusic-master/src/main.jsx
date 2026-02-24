import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { PaginationContextProvider } from './components/UseContext/Pagination.jsx'
import { LikedSongsProvider } from './components/UseContext/LikedSongs.jsx'
import { CustomPlaylistProvider } from './components/UseContext/CustomPlaylists.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LikedSongsProvider>
      <CustomPlaylistProvider>
        <PaginationContextProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </PaginationContextProvider>
      </CustomPlaylistProvider>
    </LikedSongsProvider>
  </StrictMode>
)
