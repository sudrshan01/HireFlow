import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {

    const token = localStorage.getItem("token");

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    if (role && user.role !== role) {

        if (user.role === "CANDIDATE") {
            return <Navigate to="/candidate/dashboard" replace />;
        }

        if (user.role === "RECRUITER") {
            return <Navigate to="/recruiter/dashboard" replace />;
        }

        if (user.role === "ADMIN") {
            return <Navigate to="/admin/dashboard" replace />;
        }
    }

    return children;
}

export default ProtectedRoute;