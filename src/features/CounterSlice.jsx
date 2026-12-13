import { createSlice } from "@reduxjs/toolkit";

const CounterSlice = createSlice({
    name:"counter",

    initialState:{
        count:1,
    },

    reducers:{
        increment:(state) =>{
            state.count++;
        },
        decrement:(state) =>{
            state.count--;
        },
    }
});

console.log("slice->",CounterSlice);

 export const {increment,decrement}  =CounterSlice.actions;

 export default CounterSlice.reducer;