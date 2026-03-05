import React, { useState, useEffect } from "react";
import axios from "axios";

function ExpenseForm({ fetchExpenses, editExpense, setEditExpense }) {

  const [expense, setExpense] = useState({
    description:"",
    amount:"",
    category:"",
    date:""
  });

  useEffect(()=>{

    if(editExpense){
      setExpense(editExpense);
    }

  },[editExpense]);



  const handleChange = (e)=>{

    setExpense({
      ...expense,
      [e.target.name]: e.target.value
    });

  };



  const handleSubmit = (e)=>{

    e.preventDefault();

    if(editExpense){

      axios.put(
        `http://localhost:8080/api/expenses/${editExpense.id}`,
        expense
      )
      .then(()=>{
        fetchExpenses();
        setEditExpense(null);
        resetForm();
      });

    } else {

      axios.post(
        "http://localhost:8080/api/expenses",
        expense
      )
      .then(()=>{
        fetchExpenses();
        resetForm();
      });

    }

  };



  const resetForm = ()=>{

    setExpense({
      description:"",
      amount:"",
      category:"",
      date:""
    });

  };



  return(

    <form onSubmit={handleSubmit} className="form">

      <input
        type="text"
        name="description"
        placeholder="Description"
        value={expense.description}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={expense.amount}
        onChange={handleChange}
        required
      />

      <select
        name="category"
        value={expense.category}
        onChange={handleChange}
        required
      >
        <option value="">Category</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
      </select>

      <input
        type="date"
        name="date"
        value={expense.date}
        onChange={handleChange}
        required
      />

      <button type="submit">

        {editExpense ? "Update Expense" : "Add Expense"}

      </button>

    </form>

  );

}

export default ExpenseForm;