
import { Wave } from "@/pages/waves/types/wave";
import { createSlice } from "@reduxjs/toolkit";

interface WaveState {
    waveActive: null | Wave;
}

const initialState: WaveState = {
    waveActive: null
};

const waveSlice = createSlice({
    name: "wave",
    initialState,
    reducers: {
        setWaveActiveAction: (state, action) => {
            state.waveActive = action.payload
        }
    },
});

export const {
   setWaveActiveAction
} = waveSlice.actions;

export default waveSlice.reducer;
