import {configureStore, createSlice} from '@reduxjs/toolkit'

const tableSlice = createSlice({
    name: "tables",
    initialState:[],
    reducers:{
        addTables:(state,action)=>{
            console.log(` dispatched: ${action.payload}`)
            return action.payload
        }
    }
})

const store = configureStore({
    reducer: {
        tables: tableSlice.reducer
    }
})

export const {addTables} = tableSlice.actions

export default store;
