import axios from "axios";

const API = "http://localhost:5000/api/auth";

export const uploadResume = async(formData) => {

    const token = localStorage.getItem("token");

    return axios.post(
        `${API}/upload-resume`,
        formData,
        {
            headers: {
                Authorization: token,
                "Content-Type": "multipart/form-data"
            }
        }
    );
};