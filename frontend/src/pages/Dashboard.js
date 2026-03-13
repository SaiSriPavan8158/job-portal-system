import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {

    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {

        try {

            const res = await API.get("/jobs");

            setJobs(res.data);

        } catch (error) {
            console.log(error);
        }

    };

    return (
        <div style={{ padding: "30px", background: "#f4f6f8", minHeight: "100vh" }}>
            <h2>Jobs Based On Your Profile</h2>
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))",
                gap: "20px",
                marginTop: "20px"
            }}>
                {jobs.map((job) => (
                    <div key={job.id} style={{
                        background: "white",
                        padding: "20px",
                        borderRadius: "10px",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
                    }}>
                        <h3>{job.title}</h3>
                        <p style={{ color: "gray" }}>{job.company}</p>
                        <p>📍 {job.location}</p>
                        <p>{job.description}</p>
                        <button style={{
                            background: "#2563eb",
                            color: "white",
                            border: "none",
                            padding: "10px",
                            borderRadius: "5px",
                            marginTop: "10px"
                        }}>
                            Apply
                        </button>

                    </div>
                ))}

            </div>

        </div>

    );

}

export default Dashboard;