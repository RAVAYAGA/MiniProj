import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

import ExpenseForm from "./Components/ExpenseForm";
import ExpenseList from "./Components/ExpenseList";
import ExpenseChart from "./Components/ExpenseChart";
import CategorySummary from "./Components/CategorySummary";

function App() {

  const [expenses, setExpenses] = useState([]);
  const [totalExpense, setTotalExpense] = useState(0);
  const [monthlyExpense, setMonthlyExpense] = useState(0);
  const [budget, setBudget] = useState("");
  const [budgetLeft, setBudgetLeft] = useState(0);
  const [editExpense, setEditExpense] = useState(null);



  const fetchExpenses = () => {

    axios.get("http://localhost:8080/api/expenses")
      .then(res => {

        const data = res.data;

        setExpenses(data);

        // Total Expense
        const total = data.reduce(
          (sum, exp) => sum + exp.amount,
          0
        );

        setTotalExpense(total);


        // Monthly Expense
        const currentMonth = new Date().getMonth();

        const monthlyTotal = data
          .filter(exp => {

            const expenseMonth =
              new Date(exp.date).getMonth();

            return expenseMonth === currentMonth;

          })
          .reduce((sum, exp) => sum + exp.amount, 0);

        setMonthlyExpense(monthlyTotal);


        // Budget Left
        if (budget !== "") {
          setBudgetLeft(Number(budget) - monthlyTotal);
        }

      })
      .catch(err => console.log(err));

  };



  useEffect(() => {
    fetchExpenses();
  }, []);



  useEffect(() => {

    if (budget !== "") {

      setBudgetLeft(Number(budget) - monthlyExpense);

    }

  }, [budget, monthlyExpense]);



  return (

    <div className="container">

      <h1>Expense Tracker</h1>


      {/* Dashboard */}

      <div className="dashboard">


        <div className="card monthly">

          <h3>Set Monthly Budget</h3>

          <input
            type="number"
            placeholder="Enter Budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          />

        </div>


        <div className="card total">

          <h3>Total Expense</h3>

          <h2>₹ {totalExpense}</h2>

        </div>


        <div className="card monthly">

          <h3>Monthly Expense</h3>

          <h2>₹ {monthlyExpense}</h2>

        </div>


        <div className="card budget">

          <h3>Budget Left</h3>

          <h2>₹ {budgetLeft}</h2>

          {budgetLeft < 0 && (

            <p style={{color:"white"}}>

              ⚠ Budget Exceeded

            </p>

          )}

        </div>

      </div>



      <ExpenseForm
 fetchExpenses={fetchExpenses}
 editExpense={editExpense}
 setEditExpense={setEditExpense}
/>


      {/* Chart + Summary */}

      <div className="chart-row">

        <div className="chart-container">

          <ExpenseChart />

        </div>

        <CategorySummary />

      </div>



      <ExpenseList
 expenses={expenses}
 fetchExpenses={fetchExpenses}
 setEditExpense={setEditExpense}
/>

    </div>

  );

}

export default App;