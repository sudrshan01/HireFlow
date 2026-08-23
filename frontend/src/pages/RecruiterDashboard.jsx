import {
    useEffect,
    useState
} from "react";

import {
    Link
} from "react-router-dom";

import api from "../services/api";

const statuses = [
    "APPLIED",
    "UNDER_REVIEW",
    "SHORTLISTED",
    "INTERVIEW",
    "SELECTED",
    "REJECTED"
];

function RecruiterDashboard() {

    const [jobs, setJobs] = useState([]);

    const [applications, setApplications] =
        useState([]);

    const [error, setError] =
        useState("");

    const loadData = async () => {

        try {

            const [
                jobsResponse,
                applicationsResponse
            ] = await Promise.all([
                api.get("/jobs/recruiter/my-jobs"),
                api.get("/recruiter/applications")
            ]);

            setJobs(
                jobsResponse.data.content
            );

            setApplications(
                applicationsResponse.data
            );

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to load dashboard."
            );
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const deleteJob = async (id) => {

        if (
            !window.confirm(
                "Delete this job?"
            )
        ) {
            return;
        }

        try {

            await api.delete(
                `/jobs/${id}`
            );

            loadData();

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to delete job."
            );
        }
    };

    const changeStatus =
        async (id, status) => {

            try {

                await api.put(
                    `/recruiter/applications/${id}/status`,
                    {
                        status
                    }
                );

                loadData();

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    "Unable to update status."
                );
            }
        };

    return (
        <main className="container dashboard">

            <div className="section-title">

                <div>

                    <p className="eyebrow">
                        RECRUITER
                    </p>

                    <h1>
                        Recruiter Dashboard
                    </h1>

                </div>

                <Link
                    className="button-link"
                    to="/recruiter/jobs/create"
                >
                    + Create Job
                </Link>

            </div>

            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            <div className="stats">

                <div className="stat card">
                    <b>
                        {jobs.length}
                    </b>

                    <span>
                        My Jobs
                    </span>
                </div>

                <div className="stat card">
                    <b>
                        {applications.length}
                    </b>

                    <span>
                        Applications
                    </span>
                </div>

                <div className="stat card">
                    <b>
                        {
                            applications.filter(
                                (app) =>
                                    app.status ===
                                    "SHORTLISTED"
                            ).length
                        }
                    </b>

                    <span>
                        Shortlisted
                    </span>
                </div>

            </div>

            <section>

                <h2>
                    My Jobs
                </h2>

                {jobs.length === 0 ? (
                    <div className="empty card">
                        You haven't posted any jobs.
                    </div>
                ) : (

                    <div className="table-wrap">

                        <table>

                            <thead>

                                <tr>
                                    <th>Title</th>
                                    <th>Company</th>
                                    <th>Location</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {jobs.map(
                                    (job) => (

                                        <tr
                                            key={job.id}
                                        >

                                            <td>
                                                {job.title}
                                            </td>

                                            <td>
                                                {job.company}
                                            </td>

                                            <td>
                                                {job.location}
                                            </td>

                                            <td>

                                                <div className="action-row">

                                                    <Link
                                                        className="small-button"
                                                        to={`/recruiter/jobs/edit/${job.id}`}
                                                    >
                                                        Edit
                                                    </Link>

                                                    <button
                                                        className="danger small-button"
                                                        onClick={() =>
                                                            deleteJob(
                                                                job.id
                                                            )
                                                        }
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>
                                    )
                                )}

                            </tbody>

                        </table>

                    </div>
                )}

            </section>

            <section>

                <h2>
                    Applicants
                </h2>

                {applications.length === 0 ? (

                    <div className="empty card">
                        No applications yet.
                    </div>

                ) : (

                    <div className="table-wrap">

                        <table>

                            <thead>

                                <tr>
                                    <th>Candidate</th>
                                    <th>Email</th>
                                    <th>Job</th>
                                    <th>Status</th>
                                </tr>

                            </thead>

                            <tbody>

                                {applications.map(
                                    (application) => (

                                        <tr
                                            key={
                                                application.id
                                            }
                                        >

                                            <td>
                                                {
                                                    application.candidateName
                                                }
                                            </td>

                                            <td>
                                                {
                                                    application.candidateEmail
                                                }
                                            </td>

                                            <td>
                                                {
                                                    application.jobTitle
                                                }
                                            </td>

                                            <td>

                                                <select
                                                    value={
                                                        application.status
                                                    }
                                                    onChange={(event) =>
                                                        changeStatus(
                                                            application.id,
                                                            event.target.value
                                                        )
                                                    }
                                                >

                                                    {statuses.map(
                                                        (status) => (

                                                            <option
                                                                key={status}
                                                                value={status}
                                                            >
                                                                {status}
                                                            </option>
                                                        )
                                                    )}

                                                </select>

                                            </td>

                                        </tr>
                                    )
                                )}

                            </tbody>

                        </table>

                    </div>
                )}

            </section>

        </main>
    );
}

export default RecruiterDashboard;