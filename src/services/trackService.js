import axios from "axios"

const baseUrl = import.meta.env.VITE_BACKEND_URL


const createTrack = async (data) => {
    try {
        const url = `${baseUrl}/tracks/add-track`
        const response = await axios.post(url, data)
        return response
    } catch (error) {
        return error
    }
}


const getAllTracks = async () => {
    try {
        const url = `${baseUrl}/tracks`
        const response = await axios.get(url)
        return response
    } catch (error) {
        return error
    }
}


const deleteTrack = async (id) => {
    try {
        const url = `${baseUrl}/tracks/${id}`
        const response = await axios.delete(url)
        return response
    } catch (error) {
        return error
    }
}


const updateTrack = async (id, data) => {
    try {
        const url = `${baseUrl}/tracks/${id}`
        const response = await axios.put(url, data)
        return response
    } catch (error) {
        return error
    }
}

export {
    createTrack,
    getAllTracks,
    deleteTrack,
    updateTrack
}
