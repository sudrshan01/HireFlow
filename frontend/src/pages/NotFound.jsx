import {
    Link
} from "react-router-dom";

function NotFound() {

    return (
        <main className="auth-page">

            <div className="auth-card center">

                <p className="eyebrow">
                    ERROR
                </p>

                <h1>
                    404
                </h1>

                <p className="muted">
                    The page you're looking for
                    doesn't exist.
                </p>

                <Link
                    className="button-link"
                    to="/"
                >
                    Back to Home
                </Link>

            </div>

        </main>
    );
}

export default NotFound;