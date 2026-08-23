import {
    useEffect,
    useState
} from "react";

import api from "../services/api";

function CandidateDashboard() {

    const [applications, setApplications] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const loadApplications = async () => {

        try {

            const response =
                await api.get(
                    "/candidate/applications"
                );

            setApplications(response.data);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to load applications."
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        loadApplications();
    }, []);

    const withdraw = async (id) => {

        const confirmed =
            window.confirm(
                "Withdraw this application?"
            );

        if (!confirmed) {
            return;
        }

        try {

            await api.delete(
                `/candidate/applications/${id}`
            );

            loadApplications();

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to withdraw application."
            );
        }
    };

    return (
        <main className="container dashboard">

            <div className="section-title">

                <div>
                    <p className="eyebrow">
                        CANDIDATE
                    </p>

                    <h1>
                        My Applications
                    </h1>
                </div>

                <span>
                    {applications.length}
                    {" "}applications
                </span>

            </div>

            {error && (
                <div className="error">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="loading">
                    Loading applications...
                </div>
            ) : applications.length === 0 ? (
                <div className="empty card">
                    You haven't applied for any jobs yet.
                </div>
            ) : (
                <div className="grid">

                    {applications.map(
                        (application) => (

                            <article
                                className="card"
                                key={application.id}
                            >

                                <span className="tag">
                                    {application.status}
                                </span>

                                <h3>
                                    {application.jobTitle}
                                </h3>

                                <strong>
                                    {application.company}
                                </strong>

                                <p>
                                    Applied on{" "}
                                    {new Date(
                                        application.appliedAt
                                    ).toLocaleDateString()}
                                </p>

                                <p className="muted">
                                    {application.coverLetter}
                                </p>

                                {application.status ===
                                    "APPLIED" && (

                                    <button
                                        className="danger"
                                        onClick={() =>
                                            withdraw(
                                                application.id
                                            )
                                        }
                                    >
                                        Withdraw
                                    </button>
                                )}

                            </article>
                        )
                    )}

                </div>
            )}

        </main>
    );
}

export default CandidateDashboard;