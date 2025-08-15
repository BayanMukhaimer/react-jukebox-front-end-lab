import React from 'react'
import { deleteTrack } from '../../services/trackService'

const TrackDeleteButton = ({ trackId, getAllTracks }) => {
  console.log(trackId)

  const handleDelete = async () => {
    await deleteTrack(trackId)
    getAllTracks()
  }

  return (
    <button onClick={handleDelete}>Delete</button>
  )
}

export default TrackDeleteButton
