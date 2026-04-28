import {configureStore} from "@reduxjs/toolkit";
import searchReducer from "../feature/searchSlice";
import favoriteReducer from "../feature/favoriteSlice";
import weatherReducer from "../feature/weatherSlice";
import cryptoReducer from "../feature/cryptoSlice";
import usersReducer from "../feature/usersSlice";
export const store = configureStore({
    reducer:{
       search : searchReducer,
       favorite : favoriteReducer,
       weather : weatherReducer,
       crypto : cryptoReducer,
       users : usersReducer,
    }
});