import {createSlice,createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";
export const fetchWeather = createAsyncThunk("weather/fetchWeather",async()=>{
    const response = await axios.get("https://api.open-meteo.com/v1/forecast?latitude=28.6&longitude=77.2&current_weather=true");
    return response.data.current_weather;
});
const weatherSlice = createSlice({
    name : "weather",
    initialState:{
        loading : false,
        weather : null,
        error : null,
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(fetchWeather.pending,(state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchWeather.fulfilled,(state,action)=>{
            state.loading = false;
            state.weather = action.payload;
        })
        .addCase(fetchWeather.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.error.message;
        });
    }
})
export default weatherSlice.reducer;