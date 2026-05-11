import { useState } from "react";

import axios from "axios";

function UploadResume() {

    const [file,setFile]
        = useState(null);

    const handleUpload = async(e)=>{

        e.preventDefault();

        try {

            const formData =
                new FormData();

            formData.append(
                "resume",
                file
            );

            const token =
                localStorage.getItem("token");

            await axios.post(

                "http://localhost:5000/api/auth/upload-resume",

                formData,

                {
                    headers: {

                        Authorization:
                        `Bearer ${token}`,

                        "Content-Type":
                        "multipart/form-data"
                    }
                }
            );

            alert("Resume Uploaded");

        } catch(error) {

            console.log(error);

            alert("Upload Failed");
        }
    };

    return (

        <div className="container">

            <h1>
                Upload Resume
            </h1>

            <form onSubmit={handleUpload}>

                <input
                    type="file"
                    onChange={(e)=>
                        setFile(
                            e.target.files[0]
                        )
                    }
                />

                <br /><br />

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
                    Upload
                </button>

            </form>

        </div>
    );
}

export default UploadResume;