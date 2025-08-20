import React, {useContext} from 'react';
import {GlobalContext} from "../context/state.jsx";
import Transaction from "./Transaction.jsx";

const TransactionList = () => {
    const {transactions}=useContext(GlobalContext);
    return (
        <div className="flex flex-col mt-6">
            <ul>
                {transactions.map(transaction => (
                    <Transaction transaction={transaction} key={transaction.id}/>
                ))}
            </ul>
        </div>
    );
};

export default TransactionList;