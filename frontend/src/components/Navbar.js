import { Link } from "react-router-dom";

function Navbar() {

    const token = localStorage.getItem("token");

    const logout = () => {

        localStorage.removeItem("token");

        alert("Logged Out");

        window.location.href = "/login";
    };
    const user =
JSON.parse(localStorage.getItem("user"));


    return (

        <div
            style={{
    padding: "15px 30px",
    background: "black",
    color: "white",
    display: "flex",
    justifyContent: "space-evenly",
    alignItems: "center",
    width: "100%",
    
}}
        >

            <Link
                to="/"
                style={{ color: "white",
                    textDecoration: "none",
                 }}
            >
                Home
            </Link>

            {
    !token && (

        <>
            <Link
                to="/login"
                style={{ color: "white" }}
            >
                Login
            </Link>

            <Link
                to="/register"
                style={{ color: "white" }}
            >
                Register
            </Link>
        </>
    )
}

            <Link
                to="/post-job"
                style={{ color: "white",textDecoration: "none",}}
            >
                Post Job
            </Link>

            {
    user?.role === "user" && (

        <Link to="/upload-resume"  
         style={{
        color: "white", textDecoration: "none",
        
    }}>
            Upload Resume
        </Link>
    )
}
             <Link
                to="/applied-jobs"
                style={{ color: "white",textDecoration: "none", }}
            >
                Applied Jobs
            </Link>
             <Link
                to="/recruiter-applications"
                style={{ color: "white",
                    textDecoration: "none",
                 }}
            >
                Applicants
            </Link>

            {
                token && (

                    <button onClick={logout}>
                        Logout
                    </button>
                )
            }

        </div>
    );
}

export default Navbar;