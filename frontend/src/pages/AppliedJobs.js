import { useEffect, useState } from "react";

import axios from "axios";

function AppliedJobs() {

    const [applications, setApplications]
        = useState([]);

    const user =
        JSON.parse(
            localStorage.getItem("user")
        );



    useEffect(() => {

        if(user?.role !== "recruiter") {

            fetchAppliedJobs();
        }

    }, [user?.role]);




    const fetchAppliedJobs = async() => {

        try {

            const token =
                localStorage.getItem("token");

            const res = await axios.get(

                "http://localhost:5000/api/jobs/applied",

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





    // RECRUITER BLOCK

    if(user?.role === "recruiter") {

        return (

            <div className="container">

                <h1>
                    This is User Page
                </h1>

                <p>
                    Recruiters cannot access
                    Applied Jobs page.
                </p>

            </div>
        );
    }





    return (

        <div className="container">

            <h1>
                Applied Jobs
            </h1>

            {
                applications.length === 0 ? (

                    <p>
                        No applied jobs yet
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
                                {app.job.company}
                            </p>

                            <p>
                                {app.job.location}
                            </p>

                            <p>
                                ₹ {app.job.salary}
                            </p>

                            <h3>
                                Status:
                                {" "}
                                {app.status}
                            </h3>

                        </div>
                    ))
                )
            }

        </div>
    );
}

export default AppliedJobs;