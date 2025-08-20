import React, {useContext} from 'react';
import {FaTrash} from "react-icons/fa";
import {GlobalContext} from "../context/state.jsx";

const Transaction = ({transaction}) => {
    const {deleteTransaction}=useContext(GlobalContext);
    function handleDelete(id){
        deleteTransaction(id)
    }
    const sign=transaction.amount>0?"+":"-"
    return (
        <li className="p-2 border-none border-gray-200 w-full bg-purple-400 rounded-lg m-2">
            <div className="flex items-center justify-between">
                <div>{transaction.text}</div>
                <div className="flex items-center justify-between">
                    <div className="px-2">{sign}{Math.abs(transaction.amount)}</div>
                    <FaTrash className="size-4 text-red-600 hover:text-red-400 cursor-pointer" onClick={() => handleDelete(transaction.id)}/>
                </div>
            </div>
        </li>
    );
};

export default Transaction;