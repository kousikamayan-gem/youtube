import { configureStore } from "@reduxjs/toolkit";
import appSlice from "./appSlice";
import videoSlice from "./videosSlice";
import cacheSlice from "./cacheSlice";
import chatSlice from "./chatSlice";

const appStore = configureStore({
    reducer: {
        app: appSlice,
        video: videoSlice,
        cache: cacheSlice,
        chat: chatSlice
    },
    devTools: true
});

export default appStore;