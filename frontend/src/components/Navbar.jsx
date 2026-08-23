import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (
        <header className="topbar">

            <div className="brand">

                <Link to="/">
                    HireFlow
                </Link>

                <span>
                    Smart Recruitment Platform
                </span>

            </div>

            <nav>

                <Link to="/">
                    Jobs
                </Link>

                {!token && (
                    <>
                        <Link to="/login">
                            Login
                        </Link>

                        <Link to="/register">
                            Register
                        </Link>
                    </>
                )}

                {user?.role === "CANDIDATE" && (
                    <Link to="/candidate/dashboard">
                        Dashboard
                    </Link>
                )}

                {user?.role === "RECRUITER" && (
                    <Link to="/recruiter/dashboard">
                        Dashboard
                    </Link>
                )}

                {user?.role === "ADMIN" && (
                    <Link to="/admin/dashboard">
                        Dashboard
                    </Link>
                )}

                {user && (
                    <>
                        <span className="user-pill">
                            {user.name}
                        </span>

                        <button
                            className="nav-button"
                            onClick={logout}
                        >
                            Logout
                        </button>
                    </>
                )}

            </nav>

        </header>
    );
}

export default Navbar;