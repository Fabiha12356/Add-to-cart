import { configureStore } from "@reduxjs/toolkit";
 import addToCartsSlice from "../Feature/Addtocart/addToCartsSlice";

 export const Store = configureStore({
    reducer : {
    carts : addToCartsSlice
    }
 })
 

