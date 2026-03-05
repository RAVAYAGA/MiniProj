import React, { useEffect, useState } from "react";
import axios from "axios";

import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function ExpenseChart() {

  const [data, setData] = useState([]);

  useEffect(() => {

    axios.get("http://localhost:8080/api/expenses/category-summary")
      .then(res => {

        // Convert backend response to chart format
        const formattedData = res.data.map(item => ({
          name: item[0],
          value: item[1]
        }));

        setData(formattedData);

      })
      .catch(err => {
        console.error("Error fetching category data:", err);
      });

  }, []);

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#AA336A",
    "#FF6666"
  ];

  if (data.length === 0) {
    return (
      <div style={{textAlign:"center",marginTop:"20px"}}>
        <h3>No expense data to display</h3>
      </div>
    );
  }

  return (

    <div>

      <h2 style={{ textAlign: "center" }}>Category Spending</h2>

      <div className="chart-container">

        <PieChart width={400} height={300}>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >

            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}

          </Pie>

          <Tooltip />
          <Legend />

        </PieChart>

      </div>

    </div>

  );

}

export default ExpenseChart;