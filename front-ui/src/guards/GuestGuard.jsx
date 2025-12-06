import { Navigate } from "react-router-dom";

function GuestGuard({ children }) {
    const token = localStorage.getItem("PFTAccessToken");

    if (token) {
        return <Navigate to={"/"} replace />;
    }
    return <>{children}</>;
}

export default GuestGuard;
