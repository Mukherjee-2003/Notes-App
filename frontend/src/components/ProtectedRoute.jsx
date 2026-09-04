import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    if (loading) {
        return <div>Loading your profile...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace={true} />;
    }

    return children;
};

export default ProtectedRoute;
