import React from "react";
import axios from "axios";

function ExpenseList({ expenses, fetchExpenses, setEditExpense }){

  const deleteExpense = (id)=>{

    axios.delete(`http://localhost:8080/api/expenses/${id}`)
    .then(()=>{
      fetchExpenses();
    });

  };



  return(

    <table>

      <thead>

        <tr>
          <th>Description</th>
          <th>Amount</th>
          <th>Category</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>

      </thead>

      <tbody>

        {expenses.map(exp =>(

          <tr key={exp.id}>

            <td>{exp.description}</td>

            <td>₹ {exp.amount}</td>

            <td>{exp.category}</td>

            <td>{exp.date}</td>

            <td>

              <button
                onClick={()=>setEditExpense(exp)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={()=>deleteExpense(exp.id)}
              >
                Delete
              </button>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  );

}

export default ExpenseList;