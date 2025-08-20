import React from 'react';
import Header from "./components/header.jsx";
import Balance from "./components/Balance.jsx";
import {GlobalProvider} from "./context/state.jsx";
import IncomeExpenses from "./components/IncomeExpenses.jsx";
import TransactionList from "./components/TransactionList.jsx";
import AddTransaction from "./components/AddTransaction.jsx";

const App = () => {
    return (
        <GlobalProvider>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-l from-red-500 via-purple-700 to-indigo-200">
            <div className="w-full mt-[1rem] max-w-md mx-auto  px-6 lg:px-8 bg-white rounded shadow-lg mt-6[rem] flex flex-col overflow-y-auto">
                <Header/>
                <div className="flex flex-col p-4 mt-2">
                    <Balance/>
                    <IncomeExpenses/>
                    <TransactionList/>
                    <AddTransaction/>
                </div>
            </div>
        </div>
            </GlobalProvider>
    );
};

export default App;
