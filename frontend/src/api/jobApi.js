import axios from "axios";

const API = "http://localhost:5000/api/jobs";

export const createJob = async(data) => {

    const token = localStorage.getItem("token");

    return axios.post(API, data, {
        headers: {
            Authorization: token
        }
    });
};

export const getJobs = async() => {

    return axios.get(API);
};