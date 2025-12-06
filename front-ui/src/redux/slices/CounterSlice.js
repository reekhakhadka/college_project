import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const counterSlice = createSlice({
    name: "counter",
    initialState: {
        value: 0,
    },
    reducers: {
        updateValue: (state, action) => {
            toast.success("Counter value updated!");
            state.value = action.payload;
        },
    },
    // extraReducers: (builder) => {},
});

export const { updateValue } = counterSlice.actions;

export default counterSlice.reducer;
