import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../services/api";

function AdminJobs() {

    const [jobs, setJobs] = useState([]);

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const statusFilter = queryParams.get("status"); // pending / approved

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

    const approveJob = async (id) => {

        try {

            await API.put(`/jobs/approve/${id}`);

            alert("Job approved");

            fetchJobs();

        } catch (error) {
            console.log(error);
        }

    };

    // filter jobs based on status
    const filteredJobs = statusFilter
        ? jobs.filter(job => job.status === statusFilter)
        : jobs;

    return (

        <div style={{ padding: "40px" }}>

            <h2>Admin Job Approval</h2>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
                gap: "20px",
                marginTop: "20px"
            }}>

                {filteredJobs.map((job) => (

                    <div key={job.id}

                        style={{
                            background: "#fff",
                            padding: "20px",
                            borderRadius: "10px",
                            boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
                        }}

                    >

                        <h3>{job.title}</h3>

                        <p><strong>Company:</strong> {job.company}</p>

                        <p>
                            <strong>Status:</strong>{" "}
                            <span style={{
                                color: job.status === "approved" ? "green" : "orange",
                                fontWeight: "bold"
                            }}>
                                {job.status}
                            </span>
                        </p>

                        {job.status === "pending" && (

                            <button
                                onClick={() => approveJob(job.id)}
                                style={{
                                    marginTop: "10px",
                                    padding: "8px 14px",
                                    border: "none",
                                    background: "#0a66c2",
                                    color: "white",
                                    borderRadius: "6px",
                                    cursor: "pointer"
                                }}
                            >

                                Approve

                            </button>

                        )}

                    </div>

                ))}

            </div>

        </div>

    );

}

export default AdminJobs;