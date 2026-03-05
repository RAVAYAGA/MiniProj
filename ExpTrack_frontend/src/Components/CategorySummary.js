import React, { useEffect, useState } from "react";
import axios from "axios";

function CategorySummary(){

  const [data,setData] = useState([]);

  useEffect(()=>{

    axios.get("http://localhost:8080/api/expenses/category-summary")
    .then(res=>{
      setData(res.data);
    });

  },[]);

  return(

    <div>

      <h3>Category Summary</h3>

      {data.map((item,index)=>(
        <p key={index}>
          {item[0]} : ₹{item[1]}
        </p>
      ))}

    </div>

  );

}

export default CategorySummary;