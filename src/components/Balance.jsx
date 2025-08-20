import React, {useContext} from 'react';
import {GlobalContext} from "../context/state.jsx";

const Balance = () => {
    const {transactions}=useContext(GlobalContext);
    const total=transactions.reduce((acc, cur) => acc + cur.amount, 0)
    return (
        <div className="flex px-4 py-2 border border-gray-200 rounded-lg shadow-sm w-full justify-between items-center">
            <h2 className="text-2xl font-bold">Balance:</h2>
            <h3 className="text-xl font-bold">${total}</h3>
        </div>
    );
};

export default Balance;