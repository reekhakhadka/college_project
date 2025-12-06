import { configureStore } from "@reduxjs/toolkit";

import CounterSlice from "./slices/CounterSlice";
import AuthSlice from "./slices/AuthSlice";

export const store = configureStore({
    reducer: {
        counter: CounterSlice,
        auth: AuthSlice,
    },
});

export default store;
