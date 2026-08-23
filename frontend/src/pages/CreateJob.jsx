import { useState } from "react";
import {
    useNavigate
} from "react-router-dom";

import api from "../services/api";

const initialJob = {
    title: "",
    description: "",
    company: "",
    location: "",
    jobType: "FULL_TIME",
    minExperience: 0,
    maxExperience: 5,
    salaryMin: "",
    salaryMax: "",
    skills: ""
};

function CreateJob() {

    const navigate = useNavigate();

    const [job, setJob] =
        useState(initialJob);

    const [error, setError] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const change = (event) => {

        setJob({
            ...job,
            [event.target.name]:
                event.target.value
        });
    };

    const submit = async (event) => {

        event.preventDefault();

        setError("");
        setLoading(true);

        try {

            await api.post(
                "/jobs",
                {
                    ...job,
                    minExperience:
                        Number(job.minExperience),
                    maxExperience:
                        Number(job.maxExperience),
                    salaryMin:
                        job.salaryMin
                            ? Number(job.salaryMin)
                            : null,
                    salaryMax:
                        job.salaryMax
                            ? Number(job.salaryMax)
                            : null
                }
            );

            navigate(
                "/recruiter/dashboard"
            );

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to create job."
            );

        } finally {

            setLoading(false);
        }
    };

    return (
        <main className="container">

            <div className="form-page">

                <div className="section-title">

                    <div>
                        <p className="eyebrow">
                            RECRUITER
                        </p>

                        <h1>
                            Create Job
                        </h1>
                    </div>

                </div>

                {error && (
                    <div className="error">
                        {error}
                    </div>
                )}

                <form
                    className="card form"
                    onSubmit={submit}
                >

                    <label>
                        Job Title
                    </label>

                    <input
                        name="title"
                        value={job.title}
                        onChange={change}
                        placeholder="Java Developer"
                        required
                    />

                    <label>
                        Company
                    </label>

                    <input
                        name="company"
                        value={job.company}
                        onChange={change}
                        placeholder="ABC Technologies"
                        required
                    />

                    <label>
                        Location
                    </label>

                    <input
                        name="location"
                        value={job.location}
                        onChange={change}
                        placeholder="Pune / Remote"
                    />

                    <label>
                        Job Type
                    </label>

                    <select
                        name="jobType"
                        value={job.jobType}
                        onChange={change}
                    >
                        <option value="FULL_TIME">
                            Full Time
                        </option>

                        <option value="PART_TIME">
                            Part Time
                        </option>

                        <option value="CONTRACT">
                            Contract
                        </option>

                        <option value="INTERNSHIP">
                            Internship
                        </option>
                    </select>

                    <label>
                        Description
                    </label>

                    <textarea
                        name="description"
                        value={job.description}
                        onChange={change}
                        placeholder="Describe the job..."
                        required
                    />

                    <div className="row">

                        <div>
                            <label>
                                Minimum Experience
                            </label>

                            <input
                                type="number"
                                name="minExperience"
                                value={job.minExperience}
                                onChange={change}
                                min="0"
                            />
                        </div>

                        <div>
                            <label>
                                Maximum Experience
                            </label>

                            <input
                                type="number"
                                name="maxExperience"
                                value={job.maxExperience}
                                onChange={change}
                                min="0"
                            />
                        </div>

                    </div>

                    <div className="row">

                        <div>
                            <label>
                                Minimum Salary
                            </label>

                            <input
                                type="number"
                                name="salaryMin"
                                value={job.salaryMin}
                                onChange={change}
                                placeholder="400000"
                            />
                        </div>

                        <div>
                            <label>
                                Maximum Salary
                            </label>

                            <input
                                type="number"
                                name="salaryMax"
                                value={job.salaryMax}
                                onChange={change}
                                placeholder="800000"
                            />
                        </div>

                    </div>

                    <label>
                        Skills
                    </label>

                    <input
                        name="skills"
                        value={job.skills}
                        onChange={change}
                        placeholder="Java, Spring Boot, MySQL, React"
                    />

                    <div className="row">

                        <button
                            type="submit"
                            disabled={loading}
                        >
                            {loading
                                ? "Creating..."
                                : "Create Job"}
                        </button>

                        <button
                            type="button"
                            className="secondary"
                            onClick={() =>
                                navigate(
                                    "/recruiter/dashboard"
                                )
                            }
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </main>
    );
}

export default CreateJob;