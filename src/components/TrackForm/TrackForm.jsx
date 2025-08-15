import { useState, useEffect } from "react"
import { DotLoader } from "react-spinners"
import { createTrack, updateTrack, getAllTracks as fetchAllTracks } from "../../services/trackService"

const TrackForm = ({ setFormIsShown, trackToEdit }) => {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({ title: '', artist: '' })

    useEffect(() => {
        if (trackToEdit) {
            setFormData({ title: trackToEdit.title, artist: trackToEdit.artist })
        }
    }, [trackToEdit])

    const handleChange = (event) => {
        setFormData({ ...formData, [event.target.name]: event.target.value })
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (isSubmitting) return
        setIsSubmitting(true)

        let response
        if (trackToEdit) {
            response = await updateTrack(trackToEdit._id, formData)
        } else {
            response = await createTrack(formData)
        }

        if (response.status === 200 || response.status === 201) {
            await fetchAllTracks()
            setFormIsShown(false)
        }

        setIsSubmitting(false)
    }

    return (
        <div>
            <h2>{trackToEdit ? "Edit Track" : "Add a New Track"}</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Title</label>
                <input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="artist">Artist</label>
                <input
                    id="artist"
                    name="artist"
                    value={formData.artist}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {isSubmitting ? (trackToEdit ? "Updating..." : "Submitting...") : (trackToEdit ? "Update" : "Submit")}
                </button>

                {isSubmitting && <DotLoader />}
            </form>
        </div>
    )
}

export default TrackForm
