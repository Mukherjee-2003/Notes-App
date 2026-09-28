import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import GuestRoute from "./components/GuestRoute";
import Register from "./pages/Register";
import Notes from "./pages/Notes";
import NoteDetails from "./pages/NoteDetails";
import EditNote from "./pages/EditNote";
import { useContext } from "react";
import AuthContext from "./context/AuthContext";
import VerifyEmail from "./pages/VerifyEmail";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import AdminRoute from "./components/AdminRoute";
import AdminDashboard from "./pages/AdminDashboard";

const App = () => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <div>Loading Application...</div>;
    }
    return (
        <Routes>
            <Route
                path="/"
                element={
                    <Navigate
                        to={user ? "/dashboard" : "/login"}
                        replace={true}
                    />
                }
            />

            <Route
                path="/admin"
                element={
                    <AdminRoute>
                        <AdminDashboard />
                    </AdminRoute>
                }
            />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route path="/verify-email" element={<VerifyEmail />} />

            <Route path="/forgot-password" element={<ForgotPassword />} />

            <Route path="/reset-password" element={<ResetPassword />} />

            <Route
                path="/login"
                element={
                    <GuestRoute>
                        <Login />
                    </GuestRoute>
                }
            />
            <Route
                path="/register"
                element={
                    <GuestRoute>
                        <Register />
                    </GuestRoute>
                }
            />
            <Route
                path="/notes"
                element={
                    <ProtectedRoute>
                        <Notes />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/notes/:id"
                element={
                    <ProtectedRoute>
                        <NoteDetails />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/notes/:id/edit"
                element={
                    <ProtectedRoute>
                        <EditNote />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
};

export default App;
