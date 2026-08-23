import { useEffect, useState } from "react";

import api from "../services/api";
import JobCard from "../components/JobCard";

function Home() {

    const [jobs, setJobs] = useState([]);

    const [query, setQuery] = useState("");

    const [page, setPage] = useState(0);

    const [totalPages, setTotalPages] = useState(0);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const loadJobs = async () => {

        setLoading(true);
        setError("");

        try {

            const response = await api.get(
                "/jobs",
                {
                    params: {
                        q: query,
                        page: page,
                        size: 9
                    }
                }
            );

            setJobs(response.data.content);

            setTotalPages(
                response.data.totalPages
            );

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to load jobs."
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        loadJobs();
    }, [page]);

    const search = () => {
        setPage(0);
        loadJobs();
    };

    return (
        <>

            <section className="hero">

                <div className="hero-content">

                    <p className="eyebrow">
                        HIRING, SIMPLIFIED
                    </p>

                    <h1>
                        Find your next opportunity.
                    </h1>

                    <p>
                        Search jobs, apply in seconds,
                        and manage your recruitment journey.
                    </p>

                    <div className="search-box">

                        <input
                            value={query}
                            onChange={(event) =>
                                setQuery(event.target.value)
                            }
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    search();
                                }
                            }}
                            placeholder="Search job, skill or location..."
                        />

                        <button onClick={search}>
                            Search
                        </button>

                    </div>

                </div>

            </section>

            <main className="container">

                <div className="section-title">

                    <div>
                        <p className="eyebrow">
                            OPPORTUNITIES
                        </p>

                        <h2>
                            Latest Jobs
                        </h2>
                    </div>

                    <span>
                        {jobs.length} jobs
                    </span>

                </div>

                {loading && (
                    <div className="loading">
                        Loading jobs...
                    </div>
                )}

                {error && (
                    <div className="error">
                        {error}
                    </div>
                )}

                {!loading && !error && (
                    <div className="grid">

                        {jobs.map((job) => (
                            <JobCard
                                key={job.id}
                                job={job}
                            />
                        ))}

                    </div>
                )}

                {!loading && jobs.length === 0 && (
                    <div className="empty">
                        No jobs found.
                    </div>
                )}

                <div className="pagination">

                    <button
                        disabled={page === 0}
                        onClick={() =>
                            setPage((current) =>
                                current - 1
                            )
                        }
                    >
                        Previous
                    </button>

                    <span>
                        Page {page + 1} /{" "}
                        {Math.max(totalPages, 1)}
                    </span>

                    <button
                        disabled={
                            page + 1 >= totalPages
                        }
                        onClick={() =>
                            setPage((current) =>
                                current + 1
                            )
                        }
                    >
                        Next
                    </button>

                </div>

            </main>

        </>
    );
}

export default Home;