import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name :'cart',
    initialState:{
       carItems:null,
    },
    reducers:{
        addToCart:(state,action) =>{
            state.carItems.push(action.payload)

        },
        removeFromCart:()=>{},
    },
});

export const {addToCart,removeFromCart} = cartSlice.actions
export default cartSlice.reducer;