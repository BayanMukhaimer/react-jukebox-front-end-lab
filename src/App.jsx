import { useState } from 'react'

import TrackForm from './components/TrackForm/TrackForm'
import TrackList from './components/TrackList/TrackList'
import NowPlaying from "./components/NowPlaying/NowPlaying"

const App = () => {
  const [formIsShown, setFormIsShown] = useState(false)
  const [trackToEdit, setTrackToEdit] = useState(null)
  const [currentlyPlaying, setCurrentlyPlaying] = useState(null)

  const handleShowFormClick = () => {
    setTrackToEdit(null)
    setFormIsShown(true)
  }

  return (
    <>
      <h1>Track List</h1>

      <button onClick={handleShowFormClick}>Add New Track</button>

      {formIsShown && (
        <TrackForm
          setFormIsShown={setFormIsShown}
          trackToEdit={trackToEdit}
        />
      )}

      <TrackList
        setFormIsShown={setFormIsShown}
        setTrackToEdit={setTrackToEdit}
        setCurrentlyPlaying={setCurrentlyPlaying}
      />

      {currentlyPlaying && <NowPlaying track={currentlyPlaying} />}
    </>
  )
}

export default App
