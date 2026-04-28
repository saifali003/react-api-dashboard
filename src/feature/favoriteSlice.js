import {createSlice} from "@reduxjs/toolkit";
const favoriteSlice = createSlice({
    name : "favorite",
    initialState:{
        favorites : [],
    },
    reducers:{
        addToFavorite:(state,action)=>{
            const exist = state.favorites.find((item)=> item.id===action.payload.id);
            if(!exist){
                state.favorites.push(action.payload)
            }
        },
        removeFromFavorite:(state,action)=>{
            state.favorites = state.favorites.filter((item)=> item.id!==action.payload);
        } 
    }
});
export const {addToFavorite,removeFromFavorite} = favoriteSlice.actions;
export default favoriteSlice.reducer;