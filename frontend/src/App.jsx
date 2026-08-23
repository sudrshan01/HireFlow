import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import CandidateDashboard from "./pages/CandidateDashboard";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import CreateJob from "./pages/CreateJob";
import EditJob from "./pages/EditJob";

import NotFound from "./pages/NotFound";

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                {/* PUBLIC */}
                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* CANDIDATE */}
                <Route
                    path="/candidate/dashboard"
                    element={
                        <ProtectedRoute role="CANDIDATE">
                            <CandidateDashboard />
                        </ProtectedRoute>
                    }
                />

                {/* RECRUITER */}
                <Route
                    path="/recruiter/dashboard"
                    element={
                        <ProtectedRoute role="RECRUITER">
                            <RecruiterDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/recruiter/jobs/create"
                    element={
                        <ProtectedRoute role="RECRUITER">
                            <CreateJob />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/recruiter/jobs/edit/:id"
                    element={
                        <ProtectedRoute role="RECRUITER">
                            <EditJob />
                        </ProtectedRoute>
                    }
                />

                {/* ADMIN */}
                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute role="ADMIN">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                {/* 404 */}
                <Route
                    path="/404"
                    element={<NotFound />}
                />

                <Route
                    path="*"
                    element={<Navigate to="/404" replace />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;