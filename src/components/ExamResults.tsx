import { useEffect, useState } from "react";
import "../css/table.css";
import axios from "axios";
export default function ExamResults() {

    const[userRes,setuserRes] = useState([]);

    useEffect(()=>{
        axios.get("http://localhost:8080/exam/result/get/all").then(
            (res)=>{
                setuserRes(res.data);
            }
        );
    },[]);
  return (
    <div className="mtz">
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Email</th>
            <th scope="col">Result</th>
          </tr>
        </thead>
        <tbody>
         {userRes.map(eachUser=>(
            <tr>
            <th scope="col">{eachUser.email}</th>
            <th scope="col">{eachUser.result}</th>
          </tr>
            ))}
         
        </tbody>
      </table>
    </div>
  );
}
