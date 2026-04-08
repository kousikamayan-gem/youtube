import { createSlice } from "@reduxjs/toolkit";

const videoSlice = createSlice({
    name:"video",
    initialState: {
        videos: [],
        watchVideo: null
    },
    reducers: {
        addVideos: (state, action) => {
            state.videos.splice(100,100);
            state.videos.push(...action.payload);
            console.log(state.videos.length)
        },
        addWatchVideo: (state, action) => {
            state.watchVideo = action.payload;
        }
    }
})
export const {addVideos, addWatchVideo} =  videoSlice.actions;
export default videoSlice.reducer;