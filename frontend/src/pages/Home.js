import { useEffect, useState } from "react";

import axios from "axios";

function Home() {

    const [jobs, setJobs]
        = useState([]);

    const [page, setPage]
        = useState(1);

    const [totalPages, setTotalPages]
        = useState(1);

    const [location, setLocation]
        = useState("");

    const [salary, setSalary]
        = useState("");





    useEffect(()=>{

        fetchJobs();

// eslint-disable-next-line
    }, [page, location, salary]);








    const fetchJobs = async()=>{

        try {

            const res = await axios.get(

                `http://localhost:5000/api/jobs?page=${page}&location=${location}&salary=${salary}`

            );

            setJobs(res.data.jobs);

            setTotalPages(
                res.data.totalPages
            );

        } catch(error) {

            console.log(error);
        }
    };









    const applyJob = async(id)=>{

        try {

            const token =
                localStorage.getItem("token");

            await axios.post(

                `http://localhost:5000/api/jobs/apply/${id}`,

                {},

                {
                    headers: {
                        Authorization:
                        `Bearer ${token}`
                    }
                }
            );

            alert(
                "Applied Successfully"
            );

        } catch(error) {

            console.log(error);

            alert(
                error.response?.data?.message
            );
        }
    };









    return (

        <div className="container">

            <h1>
                Available Jobs
            </h1>






            {/* FILTERS */}

            <div
                style={{
                    marginBottom: "20px"
                }}
            >

                <input

                    type="text"

                    placeholder="Filter by Location"

                    value={location}

                    onChange={(e)=>
                        setLocation(
                            e.target.value
                        )
                    }

                    style={{
                        marginRight: "10px",
                        padding: "8px"
                    }}
                />







                <input

                    type="number"

                    placeholder="Minimum Salary"

                    value={salary}

                    onChange={(e)=>
                        setSalary(
                            e.target.value
                        )
                    }

                    style={{
                        padding: "8px"
                    }}
                />

            </div>









            {/* JOBS */}

            {
                jobs.map((job)=>(

                    <div
                        key={job._id}
                        className="card"
                    >

                        <h2>
                            {job.title}
                        </h2>

                        <p>
                            {job.company}
                        </p>

                        <p>
                            {job.location}
                        </p>

                        <p>
                            ₹ {job.salary}
                        </p>

                        <p>
                            {job.description}
                        </p>






                        {
                            JSON.parse(
                                localStorage.getItem("user")
                            )?.role === "user" && (

                                <button

                                    onClick={()=>applyJob(
                                        job._id
                                    )}
                                    style={{

        background: "black",

        color: "white",

        border: "none",

        padding: "12px 25px",

        borderRadius: "5px",

        cursor: "pointer",

        fontWeight: "bold",

        marginTop: "10px"
    }}
                                >
                                    Apply
                                </button>
                            )
                        }

                    </div>
                ))
            }










            {/* PAGINATION */}

            <div
                style={{
                    marginTop: "20px"
                }}
            >

                <button

                    disabled={page === 1}

                    onClick={()=>setPage(
                        page - 1
                    )}
                    style={{

        background: "black",

        color: "white",

        border: "none",

        padding: "12px 25px",

        borderRadius: "5px",

        cursor: "pointer",

        fontWeight: "bold",

        marginTop: "10px"
    }}
                >
                    Previous
                </button>







                <span
                    style={{
                        margin:
                        "0 15px"
                    }}
                >
                    Page {page}
                    {" "}of{" "}
                    {totalPages}
                </span>







                <button

                    disabled={
                        page === totalPages
                    }

                    onClick={()=>setPage(
                        page + 1
                    )}
                    style={{

        background: "black",

        color: "white",

        border: "none",

        padding: "12px 25px",

        borderRadius: "5px",

        cursor: "pointer",

        fontWeight: "bold",

        marginTop: "10px"
    }}
                >
                    Next
                </button>

            </div>

        </div>
    );
}

export default Home;