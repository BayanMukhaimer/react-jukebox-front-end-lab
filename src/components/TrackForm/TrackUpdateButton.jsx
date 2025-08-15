import React from 'react'
import { updateTrack } from '../../services/trackService'

const TrackUpdateButton = ({ trackId, getAllTracks }) => {
  console.log(trackId)

  const handleUpdate = async () => {
    await updateTrack(trackId)
    getAllTracks()
  }

  return (
    <button onClick={handleUpdate}>Update</button>
  )
}

export default TrackUpdateButton