import { useState } from "react";

import axios from "axios";

function PostJob() {

    const [title, setTitle]
        = useState("");

    const [company, setCompany]
        = useState("");

    const [location, setLocation]
        = useState("");

    const [salary, setSalary]
        = useState("");

    const [description, setDescription]
        = useState("");






    const submitHandler = async(e)=>{

        e.preventDefault();

        try {

            const token =
                localStorage.getItem("token");





            await axios.post(

                "http://localhost:5000/api/jobs",

                {
                    title,
                    company,
                    location,
                    salary,
                    description
                },

                {
                    headers: {
                        Authorization:
                        `Bearer ${token}`
                    }
                }
            );






            alert(
                "Job Posted Successfully"
            );






            setTitle("");

            setCompany("");

            setLocation("");

            setSalary("");

            setDescription("");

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
                Post Job
            </h1>





            <form
                onSubmit={submitHandler}
            >

                <input

                    type="text"

                    placeholder="Job Title"

                    value={title}

                    onChange={(e)=>
                        setTitle(
                            e.target.value
                        )
                    }

                    required
                />

                <br />
                <br />







                <input

                    type="text"

                    placeholder="Company"

                    value={company}

                    onChange={(e)=>
                        setCompany(
                            e.target.value
                        )
                    }

                    required
                />

                <br />
                <br />








                <input

                    type="text"

                    placeholder="Location"

                    value={location}

                    onChange={(e)=>
                        setLocation(
                            e.target.value
                        )
                    }

                    required
                />

                <br />
                <br />








                <input

                    type="number"

                    placeholder="Salary"

                    value={salary}

                    onChange={(e)=>
                        setSalary(
                            e.target.value
                        )
                    }

                    required
                />

                <br />
                <br />








                <textarea

                    placeholder="Job Description"

                    value={description}

                    onChange={(e)=>
                        setDescription(
                            e.target.value
                        )
                    }

                    required
                />

                <br />
                <br />








                <button type="submit" style={{

        background: "black",

        color: "white",

        border: "none",

        padding: "12px 25px",

        borderRadius: "5px",

        cursor: "pointer",

        fontWeight: "bold",

        marginTop: "10px"
    }}>

                    Post Job

                </button>

            </form>

        </div>
    );
}

export default PostJob;