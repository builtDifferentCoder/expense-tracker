import {createContext, useReducer} from "react";
import {AppReducer} from "./reducer.js";


const initialState={
    transactions:[
    {id:1,text:"Flowers",amount:100},
    {id:2,text:"Gym",amount:-150},
    {id:3,text:"Outdoors",amount:-200},
    {id:4,text:"Tech",amount:500},
]
}

export const GlobalContext = createContext(initialState);

export const GlobalProvider = ({ children }) => {
    const [state,dispatch]=useReducer(AppReducer,initialState)
    function addTransaction(transaction) {
        dispatch({
            type:"ADD_TRANSACTION",
            payload:transaction,
        })
    }
    function deleteTransaction(id) {
        dispatch({
            type:"DELETE_TRANSACTION",
            payload:id,
        })
    }
    return (
        <GlobalContext.Provider value={{
            transactions:state.transactions,
            addTransaction,
            deleteTransaction,
        }}>
            {children}
        </GlobalContext.Provider>
    )
}