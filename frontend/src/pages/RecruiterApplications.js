import { useEffect, useState } from "react";

import axios from "axios";

function RecruiterApplications() {

    const [applications, setApplications]
        = useState([]);

    const user =
        JSON.parse(
            localStorage.getItem("user")
        );





    useEffect(()=>{

        if(user?.role !== "user") {

            fetchApplications();
        }

    }, [user?.role]);





    const fetchApplications = async()=>{

        try {

            const token =
                localStorage.getItem("token");

            const res = await axios.get(

                "http://localhost:5000/api/jobs/recruiter/applications",

                {
                    headers: {
                        Authorization:
                        `Bearer ${token}`
                    }
                }
            );

            setApplications(res.data);

        } catch(error) {

            console.log(error);
        }
    };






    const updateStatus = async(
        id,
        status
    )=>{

        try {

            const token =
                localStorage.getItem("token");

            await axios.put(

                `http://localhost:5000/api/jobs/application-status/${id}`,

                {
                    status
                },

                {
                    headers: {
                        Authorization:
                        `Bearer ${token}`
                    }
                }
            );

            alert(
                `Application ${status}`
            );

            fetchApplications();

        } catch(error) {

            console.log(error);
        }
    };






    // USER BLOCK

    if(user?.role === "user") {

        return (

            <div className="container">

                <h1>
                    This is Recruiter Page
                </h1>

                <p>
                    Users cannot access
                    Applicants page.
                </p>

            </div>
        );
    }






    return (

        <div className="container">

            <h1>
                Applicants
            </h1>

            {
                applications.length === 0 ? (

                    <p>
                        No applicants yet
                    </p>

                ) : (

                    applications.map((app)=>(

                        <div
                            key={app._id}
                            className="card"
                        >

                            <h2>
                                {app.job.title}
                            </h2>

                            <p>
                                Applicant:
                                {" "}
                                {app.user.name}
                            </p>

                            <p>
                                Email:
                                {" "}
                                {app.user.email}
                            </p>

                            <p>
                                Status:
                                {" "}
                                {app.status}
                            </p>





                            {
                                app.user.resume && (

                                    <a
                                        href={`http://localhost:5000/${app.user.resume}`}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        View Resume
                                    </a>
                                )
                            }

                            <br />
                            <br />





                            <button
                                 style={{

        background: "black",

        color: "white",

        border: "none",

        padding: "6px 6px",

        borderRadius: "5px",

        cursor: "pointer",

        fontWeight: "bold",

        marginTop: "10px"
    }}
                                onClick={()=>updateStatus(

                                    app._id,

                                    "Accepted"
                                )}
                            >
                                Accept
                            </button>





                            <button

                                style={{

        background: "black",

        color: "white",

        border: "none",

        padding: "6px 6px",

        borderRadius: "5px",

        cursor: "pointer",

        fontWeight: "bold",

        marginTop: "10px",
        marginLeft:"10px",
    }}

                                onClick={()=>updateStatus(

                                    app._id,

                                    "Rejected"
                                )}
                                
                            >
                                Reject
                            </button>

                        </div>
                    ))
                )
            }

        </div>
    );
}

export default RecruiterApplications;