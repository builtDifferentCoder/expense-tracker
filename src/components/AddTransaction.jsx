import React, {useContext, useState} from 'react';
import {GlobalContext} from "../context/state.jsx";

const AddTransaction = () => {
    const {addTransaction}=useContext(GlobalContext);
    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        addTransaction({
            id:Math.floor(Math.random()*10000),
            text,
            amount:+amount,
        });
    }
    return (
        <div className="mt-2 flex items-center justify-center w-full">
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder={text} onChange={(e) => setText(e.target.value)}
                    className="px-3 py-2 mt-2 rounded-lg shadow-lg w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <input type="text" placeholder={amount} onChange={(e) => setAmount(e.target.value)}
                className="px-3 py-2 mt-2 rounded-lg shadow-lg w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button type="submit" className="w-full mt-2 px-3 py-2 text-white bg-purple-500 rounded-lg shadow-lg cursor-pointer focus:outline-none" onClick={handleSubmit}>Add Transaction</button>
            </form>
        </div>
    );
};

export default AddTransaction;