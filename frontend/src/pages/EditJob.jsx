import {
    useEffect,
    useState
} from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import api from "../services/api";

function EditJob() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [job, setJob] = useState(null);

    const [error, setError] =
        useState("");

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        const loadJob = async () => {

            try {

                const response =
                    await api.get(`/jobs/${id}`);

                setJob(response.data);

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    "Unable to load job."
                );

            } finally {

                setLoading(false);
            }
        };

        loadJob();

    }, [id]);

    const change = (event) => {

        setJob({
            ...job,
            [event.target.name]:
                event.target.value
        });
    };

    const submit = async (event) => {

        event.preventDefault();

        try {

            await api.put(
                `/jobs/${id}`,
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
                "Unable to update job."
            );
        }
    };

    if (loading) {
        return (
            <div className="loading">
                Loading job...
            </div>
        );
    }

    if (!job) {
        return (
            <div className="error">
                {error}
            </div>
        );
    }

    return (
        <main className="container">

            <div className="form-page">

                <p className="eyebrow">
                    RECRUITER
                </p>

                <h1>
                    Edit Job
                </h1>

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
                        required
                    />

                    <label>
                        Company
                    </label>

                    <input
                        name="company"
                        value={job.company}
                        onChange={change}
                        required
                    />

                    <label>
                        Location
                    </label>

                    <input
                        name="location"
                        value={job.location || ""}
                        onChange={change}
                    />

                    <label>
                        Job Type
                    </label>

                    <select
                        name="jobType"
                        value={job.jobType || "FULL_TIME"}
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
                        required
                    />

                    <div className="row">

                        <input
                            type="number"
                            name="minExperience"
                            value={job.minExperience ?? 0}
                            onChange={change}
                        />

                        <input
                            type="number"
                            name="maxExperience"
                            value={job.maxExperience ?? 0}
                            onChange={change}
                        />

                    </div>

                    <div className="row">

                        <input
                            type="number"
                            name="salaryMin"
                            value={job.salaryMin ?? ""}
                            onChange={change}
                        />

                        <input
                            type="number"
                            name="salaryMax"
                            value={job.salaryMax ?? ""}
                            onChange={change}
                        />

                    </div>

                    <label>
                        Skills
                    </label>

                    <input
                        name="skills"
                        value={job.skills || ""}
                        onChange={change}
                    />

                    <div className="row">

                        <button>
                            Update Job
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

export default EditJob;