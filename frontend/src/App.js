import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";

import Login from "./pages/Login";

import Register from "./pages/Register";

import PostJob from "./pages/PostJob";

import UploadResume from "./pages/UploadResume";

import AppliedJobs from "./pages/AppliedJobs";

import RecruiterApplications
from "./pages/RecruiterApplications";



function App() {

    const token =
        localStorage.getItem("token");

    return (

        <BrowserRouter>

            {
                token && <Navbar />
            }

            <Routes>





                {/* LOGIN PAGE FIRST */}

                <Route

                    path="/"

                    element={

                        token ?

                        <Navigate to="/home" />

                        :

                        <Login />
                    }
                />






                <Route

                    path="/login"

                    element={

                        token ?

                        <Navigate to="/home" />

                        :

                        <Login />
                    }
                />






                <Route

                    path="/register"

                    element={

                        token ?

                        <Navigate to="/home" />

                        :

                        <Register />
                    }
                />







                {/* PROTECTED ROUTES */}

                <Route

                    path="/home"

                    element={

                        token ?

                        <Home />

                        :

                        <Navigate to="/login" />
                    }
                />






                <Route

                    path="/post-job"

                    element={

                        token ?

                        <PostJob />

                        :

                        <Navigate to="/login" />
                    }
                />






                <Route

                    path="/upload-resume"

                    element={

                        token ?

                        <UploadResume />

                        :

                        <Navigate to="/login" />
                    }
                />







                <Route

                    path="/applied-jobs"

                    element={

                        token ?

                        <AppliedJobs />

                        :

                        <Navigate to="/login" />
                    }
                />






                <Route

                    path="/recruiter-applications"

                    element={

                        token ?

                        <RecruiterApplications />

                        :

                        <Navigate to="/login" />
                    }
                />



            </Routes>

        </BrowserRouter>
    );
}

export default App;
