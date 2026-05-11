import { useState } from "react";

import { Link } from "react-router-dom";

import { loginUser }
from "../api/authApi";



function Login() {

    const [showPassword, setShowPassword]
        = useState(false);

    const [formData, setFormData]
        = useState({

            email: "",

            password: ""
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

            const res =
                await loginUser(formData);





            localStorage.setItem(

                "token",

                res.data.token
            );





            localStorage.setItem(

                "user",

                JSON.stringify(
                    res.data.user
                )
            );





            alert(
                "Login Successful"
            );





            window.location.href =
                "/home";

        } catch(error) {

            alert(
                "Invalid Credentials"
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

                backgroundColor:"white",

                fontFamily: "Arial"
            }}
        >





            <div
                style={{

                    width: "420px",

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

                        marginBottom: "40px"
                    }}
                >
                    Login
                </h1>








                <form
                    onSubmit={handleSubmit}
                >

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

                        type={
                            showPassword
                            ? "text"
                            : "password"
                        }

                        name="password"

                        placeholder="Password"

                        onChange={handleChange}

                        required

                        style={{

                            width: "100%",

                            padding: "15px",

                            border:
                            "1px solid #ccc",

                            borderRadius: "5px",

                            fontSize: "16px"
                        }}
                    />








                    <div
                        style={{

                            textAlign: "left",

                            marginTop: "10px",

                            marginBottom: "25px"
                        }}
                    >

                        <input

                            type="checkbox"

                            onChange={()=>
                                setShowPassword(
                                    !showPassword
                                )
                            }
                        />

                        {" "}

                        Show Password

                    </div>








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

                        SIGN IN

                    </button>

                </form>









                <p
                    style={{
                        marginTop: "30px"
                    }}
                >

                    Don't have an account?

                    {" "}

                    <Link
                        to="/register"
                        style={{

                            color: "black",

                            textDecoration: "none",

                            fontWeight: "bold"
                        }}
                    >

                        Register

                    </Link>

                </p>

            </div>

        </div>
    );
}

export default Login;