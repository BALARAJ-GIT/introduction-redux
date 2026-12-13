import { configureStore } from "@reduxjs/toolkit";
import CounterReducer from "../features/CounterSlice"
import cartReducer from "../features/cartSlice"


 export const store = configureStore({
    reducer:{
        Counter: CounterReducer,
        cart:cartReducer,
    }
})