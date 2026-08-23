import {
    useEffect,
    useState
} from "react";

import api from "../services/api";

const statuses = [
    "APPLIED",
    "UNDER_REVIEW",
    "SHORTLISTED",
    "INTERVIEW",
    "SELECTED",
    "REJECTED"
];

function AdminDashboard() {

    const [stats, setStats] =
        useState({});

    const [users, setUsers] =
        useState([]);

    const [jobs, setJobs] =
        useState([]);

    const [applications, setApplications] =
        useState([]);

    const [error, setError] =
        useState("");

    const loadData = async () => {

        try {

            const [
                statsResponse,
                usersResponse,
                jobsResponse,
                applicationsResponse
            ] = await Promise.all([
                api.get("/admin/stats"),
                api.get("/admin/users"),
                api.get("/admin/jobs"),
                api.get("/admin/applications")
            ]);

            setStats(
                statsResponse.data
            );

            setUsers(
                usersResponse.data
            );

            setJobs(
                jobsResponse.data
            );

            setApplications(
                applicationsResponse.data
            );

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to load admin dashboard."
            );
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const deleteUser = async (id) => {

        if (
            !window.confirm(
                "Delete this user?"
            )
        ) {
            return;
        }

        try {

            await api.delete(
                `/admin/users/${id}`
            );

            loadData();

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to delete user."
            );
        }
    };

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
                `/admin/jobs/${id}`
            );

            loadData();

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to delete job."
            );
        }
    };

    const deleteApplication =
        async (id) => {

            if (
                !window.confirm(
                    "Delete this application?"
                )
            ) {
                return;
            }

            try {

                await api.delete(
                    `/admin/applications/${id}`
                );

                loadData();

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    "Unable to delete application."
                );
            }
        };

    const changeStatus =
        async (id, status) => {

            try {

                await api.put(
                    `/admin/applications/${id}/status`,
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

            <p className="eyebrow">
                ADMIN
            </p>

            <h1>
                Admin Dashboard
            </h1>

            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            <div className="stats">

                <div className="stat card">

                    <b>
                        {stats.users || 0}
                    </b>

                    <span>
                        Users
                    </span>

                </div>

                <div className="stat card">

                    <b>
                        {stats.jobs || 0}
                    </b>

                    <span>
                        Jobs
                    </span>

                </div>

                <div className="stat card">

                    <b>
                        {stats.applications || 0}
                    </b>

                    <span>
                        Applications
                    </span>

                </div>

            </div>

            {/* USERS */}

            <section>

                <h2>
                    Users
                </h2>

                <div className="table-wrap">

                    <table>

                        <thead>

                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Enabled</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {users.map(
                                (user) => (

                                    <tr
                                        key={user.id}
                                    >

                                        <td>
                                            {user.name}
                                        </td>

                                        <td>
                                            {user.email}
                                        </td>

                                        <td>
                                            <span className="tag">
                                                {user.role}
                                            </span>
                                        </td>

                                        <td>
                                            {
                                                user.enabled
                                                    ? "Yes"
                                                    : "No"
                                            }
                                        </td>

                                        <td>

                                            {user.role !==
                                                "ADMIN" && (

                                                <button
                                                    className="danger small-button"
                                                    onClick={() =>
                                                        deleteUser(
                                                            user.id
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </button>
                                            )}

                                        </td>

                                    </tr>
                                )
                            )}

                        </tbody>

                    </table>

                </div>

            </section>

            {/* JOBS */}

            <section>

                <h2>
                    Jobs
                </h2>

                <div className="table-wrap">

                    <table>

                        <thead>

                            <tr>
                                <th>Title</th>
                                <th>Company</th>
                                <th>Recruiter</th>
                                <th>Action</th>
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
                                            {job.recruiterName}
                                        </td>

                                        <td>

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

                                        </td>

                                    </tr>
                                )
                            )}

                        </tbody>

                    </table>

                </div>

            </section>

            {/* APPLICATIONS */}

            <section>

                <h2>
                    Applications
                </h2>

                <div className="table-wrap">

                    <table>

                        <thead>

                            <tr>
                                <th>Candidate</th>
                                <th>Job</th>
                                <th>Status</th>
                                <th>Action</th>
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

                                        <td>

                                            <button
                                                className="danger small-button"
                                                onClick={() =>
                                                    deleteApplication(
                                                        application.id
                                                    )
                                                }
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>
                                )
                            )}

                        </tbody>

                    </table>

                </div>

            </section>

        </main>
    );
}

export default AdminDashboard;