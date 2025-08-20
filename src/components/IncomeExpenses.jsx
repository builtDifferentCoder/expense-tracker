import React, {useContext} from 'react';
import {GlobalContext} from "../context/state.jsx";

const IncomeExpenses = () => {
    const {transactions}=useContext(GlobalContext);
    const amounts=transactions.map(transaction=>transaction.amount);
    const income=amounts.filter(t=>t>0).reduce((acc,cur)=>acc+cur,0)
    const expenses=amounts.filter(t=>t<0).reduce((acc,cur)=>acc+cur,0)
    return (
        <div className="grid grid-cols-2 w-full mt-6 border border-amber-400 rounded-lg shadow-amber-200 h-[5rem]">
  <div className="border-r border-amber-400 flex items-center h-full p-6 justify-center">
    <h2 className="text-xl font-bold">Income:</h2><p className="ml-2 font-bold">${income}</p>
  </div>
  <div className="flex items-center h-full p-6">
        <h2 className="text-xl font-bold">Expenses:</h2><p className="ml-2 font-bold">${expenses}</p>
  </div>
</div>
    );
};

export default IncomeExpenses;