import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AdminDashboard() {

    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalJobs: 0,
        pendingJobs: 0,
        approvedJobs: 0
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {

        try {

            const res = await API.get("/jobs");

            const jobs = res.data.jobs || res.data || [];

            const totalJobs = jobs.length;

            const pendingJobs = jobs.filter(
                (job) => job.status?.toLowerCase() === "pending"
            ).length;

            const approvedJobs = jobs.filter(
                (job) => job.status?.toLowerCase() === "approved"
            ).length;

            setStats({
                totalJobs,
                pendingJobs,
                approvedJobs
            });

        } catch (error) {
            console.log(error);
        }

    };

    const baseCardStyle = {
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        cursor: "pointer",
        transition: "0.3s",
        color: "white"
    };

    return (

        <div style={{ padding: "40px" }}>

            <h2 style={{ marginBottom: "20px" }}>Admin Dashboard</h2>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: "20px"
            }}>

                {/* TOTAL JOBS */}
                <div
                    onClick={() => navigate("/admin/jobs")}
                    style={{ ...baseCardStyle, background: "#0a66c2" }}
                >
                    <h3>Total Jobs</h3>
                    <p style={{
                        fontSize: "32px",
                        fontWeight: "bold",
                        marginTop: "10px"
                    }}>
                        {stats.totalJobs}
                    </p>
                </div>

                {/* PENDING JOBS */}
                <div
                    onClick={() => navigate("/admin/jobs?status=pending")}
                    style={{ ...baseCardStyle, background: "#f59e0b" }}
                >
                    <h3>Pending Jobs</h3>
                    <p style={{
                        fontSize: "32px",
                        fontWeight: "bold",
                        marginTop: "10px"
                    }}>
                        {stats.pendingJobs}
                    </p>
                </div>

                {/* APPROVED JOBS */}
                <div
                    onClick={() => navigate("/admin/jobs?status=approved")}
                    style={{ ...baseCardStyle, background: "#16a34a" }}
                >
                    <h3>Approved Jobs</h3>
                    <p style={{
                        fontSize: "32px",
                        fontWeight: "bold",
                        marginTop: "10px"
                    }}>
                        {stats.approvedJobs}
                    </p>
                </div>

            </div>

        </div>

    );

}

export default AdminDashboard;