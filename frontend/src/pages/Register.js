import { useState } from "react";

import {
    useNavigate,
    Link
} from "react-router-dom";

import {
    registerUser
} from "../api/authApi";



function Register() {

    const navigate =
        useNavigate();





    const [formData, setFormData]
        = useState({

            name: "",

            email: "",

            password: "",

            role: ""
        });






    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
            e.target.value
        });
    };








    const handleSubmit = async(e) => {

        e.preventDefault();

        try {

            await registerUser(formData);

            alert(
                "Registered Successfully"
            );

            navigate("/login");

        } catch(error) {

            alert(
                error.response?.data?.message
                || "Registration Failed"
            );
        }
    };










    return (

        <div
            style={{

                minHeight: "100vh",

                display: "flex",

                justifyContent: "center",

                alignItems: "center",

                backgroundColor:"white"
                ,

                fontFamily: "Arial"
            }}
        >





            <div
                style={{

                    width: "450px",

                    background: "white",

                    padding: "50px",

                    borderRadius: "15px",

                    boxShadow:
                    "0px 8px 25px rgba(0,0,0,0.2)",

                    textAlign: "center"
                }}
            >

                <h1
                    style={{

                        color: "black",

                        marginBottom: "35px"
                    }}
                >
                    Register
                </h1>








                <form
                    onSubmit={handleSubmit}
                >

                    <input

                        type="text"

                        name="name"

                        placeholder="Name"

                        onChange={handleChange}

                        required

                        style={{

                            width: "100%",

                            padding: "15px",

                            marginBottom: "20px",

                            border:
                            "1px solid #ccc",

                            borderRadius: "5px",

                            fontSize: "16px"
                        }}
                    />








                    <input

                        type="email"

                        name="email"

                        placeholder="Email"

                        onChange={handleChange}

                        required

                        style={{

                            width: "100%",

                            padding: "15px",

                            marginBottom: "20px",

                            border:
                            "1px solid #ccc",

                            borderRadius: "5px",

                            fontSize: "16px"
                        }}
                    />








                    <input

                        type="password"

                        name="password"

                        placeholder="Password"

                        onChange={handleChange}

                        required

                        style={{

                            width: "100%",

                            padding: "15px",

                            marginBottom: "20px",

                            border:
                            "1px solid #ccc",

                            borderRadius: "5px",

                            fontSize: "16px"
                        }}
                    />








                    <select

                        name="role"

                        onChange={handleChange}

                        required

                        style={{

                            width: "108%",

                            padding: "15px",

                            marginBottom: "25px",

                            border:
                            "1px solid #ccc",

                            borderRadius: "5px",

                            fontSize: "16px"
                        }}
                    >

                        <option value="">
                            Select Role
                        </option>

                        <option value="user">
                            User
                        </option>

                        <option value="recruiter">
                            Recruiter
                        </option>

                    </select>








                    <button

                        type="submit"

                        style={{

                            background: "black",

                            color: "white",

                            border: "none",

                            padding:
                            "14px 40px",

                            borderRadius: "5px",

                            fontSize: "16px",

                            cursor: "pointer",

                            fontWeight: "bold"
                        }}
                    >

                        REGISTER

                    </button>

                </form>









                <p
                    style={{
                        marginTop: "30px"
                    }}
                >

                    Already have an account?

                    {" "}

                    <Link
                        to="/login"
                        style={{

                            color: "black",

                            textDecoration: "none",

                            fontWeight: "bold"
                        }}
                    >

                        Login

                    </Link>

                </p>

            </div>

        </div>
    );
}

export default Register;