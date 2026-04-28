import { createSlice, createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";
export const fetchCrypto = createAsyncThunk("crypto/fetchCrypto",async()=>{
   const response = await axios.get("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd");
   return response.data.slice(0, 20);
});
const cryptoSlice = createSlice({
    name : "crypto",
    initialState:{
        crypto : [],
        loading : false,
        error : null
    }, 
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(fetchCrypto.pending,(state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchCrypto.fulfilled,(state,action)=>{
            state.loading = false;
            state.crypto = action.payload
        })
        .addCase(fetchCrypto.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.error.message;
        })
    }
});
export default cryptoSlice.reducer;