import { configureStore } from "@reduxjs/toolkit";
import attendanceReducer from "./features/attendanceSlice";
import waveReducer from "./features/waveSlice";

export const store = configureStore({
    reducer: {
        attendance: attendanceReducer,
        wave: waveReducer
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;