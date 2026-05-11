import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {

    const [stats, setStats] = useState({});

    useEffect(() => {

        fetchStats();

    }, []);

    const fetchStats = async() => {

        try {

            const token = localStorage.getItem("token");

            const res = await axios.get(
                "http://localhost:5000/api/admin/stats",
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setStats(res.data);

        } catch(error) {

            console.log(error);
        }
    };

    return (

        <div className="container">

            <h1>Admin Dashboard</h1>

            <div className="card">
                <h2>Total Users</h2>
                <p>{stats.totalUsers}</p>
            </div>

            <div className="card">
                <h2>Total Jobs</h2>
                <p>{stats.totalJobs}</p>
            </div>

        </div>
    );
}

export default AdminDashboard;