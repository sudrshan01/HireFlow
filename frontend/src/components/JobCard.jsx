import { useState } from "react";
import api from "../services/api";

function JobCard({ job }) {

    const [message, setMessage] = useState("");

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const apply = async () => {

        try {

            await api.post(
                `/candidate/jobs/${job.id}/apply`,
                {
                    coverLetter:
                        "I am interested in this position and would like to be considered."
                }
            );

            setMessage("Application submitted successfully.");

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Application failed."
            );
        }
    };

    return (
        <article className="card job-card">

            <div className="job-top">

                <span className="tag">
                    {job.jobType || "FULL_TIME"}
                </span>

                <span className="job-location">
                    {job.location || "Remote"}
                </span>

            </div>

            <h3>
                {job.title}
            </h3>

            <strong>
                {job.company}
            </strong>

            <p>
                {job.minExperience ?? 0}
                -
                {job.maxExperience ?? 0}
                years experience
            </p>

            <p className="muted">
                {job.description}
            </p>

            <div className="skills">

                {(job.skills || "")
                    .split(",")
                    .filter(Boolean)
                    .map((skill) => (
                        <span key={skill}>
                            {skill.trim()}
                        </span>
                    ))}

            </div>

            <div className="card-footer">

                <div>
                    ₹{job.salaryMin || 0}
                    {" - "}
                    ₹{job.salaryMax || 0}
                </div>

                {user?.role === "CANDIDATE" && (
                    <button onClick={apply}>
                        Apply
                    </button>
                )}

            </div>

            {message && (
                <p className="message">
                    {message}
                </p>
            )}

        </article>
    );
}

export default JobCard;