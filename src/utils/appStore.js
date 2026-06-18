import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feedReducer from"./feedSlice"
import connectionReducers from"./connectionSlice";
import Connections from "../conponents/Connections";
const appStore = configureStore({
    reducer : {
        user: userReducer,
        feed: feedReducer,
        connection:connectionReducers,
    },
});

export default appStore;