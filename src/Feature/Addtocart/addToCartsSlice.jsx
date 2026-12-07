import React from 'react'
import { createSlice } from '@reduxjs/toolkit'



const initialState ={
     cartsitems : []
}

 export const addToCartsSlice = createSlice({
    name : "carts",
  initialState,

  reducers:{
    addtocart : (state,action)=>{ console.log(action.payload)
// state.cartsitems.push(action.payload)

const check = state.cartsitems.find(
    item => item.id === action.payload.id
)
if(check){
    console.log("exist")
}else{
    state.cartsitems.push(action.payload)
}

    }
  }
 })

export const {addtocart} = addToCartsSlice.actions;

export default addToCartsSlice.reducer