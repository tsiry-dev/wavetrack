
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AttendanceState {
    selectedDate: string | null;
    // selectedMonth: string | null;
}

const initialState: AttendanceState = {
    selectedDate: new Date().toISOString().slice(0, 10),
    // selectedMonth: 
};

const attendanceSlice = createSlice({
    name: "attendance",
    initialState,
    reducers: {
        setSelectedDateAction: (state,action) => {
             state.selectedDate = action.payload;
             
        },

    },
});

export const {
   setSelectedDateAction
} = attendanceSlice.actions;

export default attendanceSlice.reducer;
