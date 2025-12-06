import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiURL from "@/api";
import { toast } from "react-toastify";

const initialState = {
    isAuthenticated: false,
    loginLoading: false,
    loading: false,
    user: {},
};

export const loginAction = createAsyncThunk("auth/login", async (loginData) => {
    console.log("🚀 => loginData=>", loginData);

    try {
        const response = await apiURL.post("/auth/login", loginData?.data);
        console.log("🚀 => response=>", response);
        response?.status === 200 && loginData?.navigate("/dashboard/home");
        return response.data;
    } catch (error) {
        toast.error(error.response?.data?.message || "Login failed!");
        throw error;
    }
});

export const handleRegister = createAsyncThunk("auth/register", async (registerData) => {
    try{
        const response = await apiURL.post("/auth/register", registerData?.data)
        response?.status === 201 && registerData?.navigate("/auth/login")
        return response.data;
    } catch(error){
        toast.error(error?.response?.data?.message || "Register failed!")
    }
})

export const handleMe = createAsyncThunk("auth/handleMe", async () => {
    try {
        const response = await apiURL.post("/auth/me");
        return response.data;
    } catch (error) {
        toast.error(
            error.response?.data?.message || "Failed to fetch user data!"
        );
        throw error;
    }
});

const AuthSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loginAction.pending, (state) => {
                state.loginLoading = true;
                state.isAuthenticated = false;
            })
            .addCase(loginAction.fulfilled, (state, action) => {
                state.loginLoading = false;
                state.isAuthenticated = true;
                state.user = action.payload.user;
                localStorage.setItem("PFTAccessToken", action.payload.token);
                toast.success("Login successful!");
            })
            .addCase(loginAction.rejected, (state, action) => {
                state.loginLoading = false;
                toast.error(action.payload.message || "Login failed!");
            })
            .addCase(handleMe.pending, (state) => {
                state.loading = true;
            })
            .addCase(handleMe.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = true;
                state.user = action.payload.user;
            })
            .addCase(handleMe.rejected, (state, action) => {
                state.loginLoading = false;
                state.isAuthenticated = false;
                state.user = {};
            }).addCase(handleRegister.pending, (state) => {
                state.loginLoading = true;
                state.isAuthenticated = false;
            })
            .addCase(handleRegister.fulfilled, (state, action) => {
                state.loginLoading = false;
                toast.success("Register successful!");
            })
            .addCase(handleRegister.rejected, (state, action) => {
                state.loginLoading = false;
            })
    },
});

export default AuthSlice.reducer;
