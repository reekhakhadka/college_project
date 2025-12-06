import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CustomLoadingScreen from "../components/global/CustomLoadingScreen";
import { handleMe } from "../redux/slices/AuthSlice";

export default function AuthGuard({ children }) {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { isAuthenticated, loading } = useSelector((state) => state.auth);
    console.log("🚀 => AuthGuard => loading=>", loading);

    console.log("🚀 => AuthGuard => isAuthenticated=>", isAuthenticated);

    const token = localStorage.getItem("PFTAccessToken");
    console.log("🚀 => AuthGuard => token=>", token);

    // 1. If no token → redirect
    useEffect(() => {
        if (!token) {
            navigate("/auth/login", { replace: true });
        }
    }, [token, navigate]);

    // 2. If token exists → verify token by fetching user
    useEffect(() => {
        if (token && !isAuthenticated) {
            dispatch(handleMe()); // triggers API to validate token + fetch user
        }
    }, [token, isAuthenticated, dispatch]);

    if (loading) {
        return <CustomLoadingScreen />; // or <div>Loading...</div>
    }

    if (!isAuthenticated) {
        return null; // prevents flicker; navigate will run earlier
    }

    return <>{children}</>;
}
