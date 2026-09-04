import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { Navigate } from "react-router-dom";

const GuestRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <div>Loading your Profile ...</div>;
    }

    if (user) {
        return <Navigate to="/dashboard" replace={true} />;
    }

    return children;
};

export default GuestRoute;
