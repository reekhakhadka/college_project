import React, { useEffect, useState } from "react";
import CustomLoadingScreen from "../components/global/CustomLoadingScreen";
import { Outlet } from "react-router-dom";

function AuthLayout() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate loading (API call, auth check, etc.)
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    return <>{loading ? <CustomLoadingScreen height="100vh" /> : <Outlet />}</>;
}

export default AuthLayout;
