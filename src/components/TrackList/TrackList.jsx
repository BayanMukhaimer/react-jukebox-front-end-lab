import { useEffect, useState } from 'react'
import { ClipLoader } from 'react-spinners'
import TrackDeleteButton from './TrackDeleteButton'
import { getAllTracks as fetchAllTracks } from '../../services/trackService'

const TrackList = ({ setFormIsShown, setTrackToEdit, setCurrentlyPlaying }) => {
  const [tracks, setTracks] = useState([])

  const getAllTracks = async () => {
    const response = await fetchAllTracks()
    setTracks(response.data)
  }

  useEffect(() => {
    getAllTracks()
  }, [])

  const handleEditClick = (track) => {
    setTrackToEdit(track)
    setFormIsShown(true)
  }

  const handlePlayClick = (track) => {
    setCurrentlyPlaying(track)
  }

  return (
    <div>
      <ol>
        {tracks.length ? tracks.map(track => (
          <li key={track._id}>
            <p>{track.title} by {track.artist}</p>
            
            <button onClick={() => handlePlayClick(track)}>Play</button>
            <button onClick={() => handleEditClick(track)}>Edit</button>

            <TrackDeleteButton
              trackId={track._id}
              getAllTracks={getAllTracks}
            />
          </li>
        )) : <ClipLoader color='#786ae4ff' />}
      </ol>
    </div>
  )
}

export default TrackList
