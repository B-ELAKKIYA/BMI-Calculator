
import React,{useState} from 'react'

function EmployeeInfo() {
    const[emp,setEmp]=useState({
        fullName:" ",
        phone:" ",
        skill:[],
        country:""
    })
    const handleEmployee=(e)=>{
        const[name,value,type,checked]=e.target;
        setEmp((prev)=>({
            ...prev,
            [name]:type === "checkbox"
            ? checked
           ? [...prev[name], value]
            : prev[name].filter((item)=>item !== value)
            : value,
        }));

    }
  return (
    <div>
        <form>
            <label>Name:</label>
            <input type='text' name='fullName' value={emp.fullName} onChange={handleEmployee}/>
            <br/><br/>
             <label>Phone Number:</label>
             <input type='text' name='phone' value={emp.phone} onChange={handleEmployee}/>
             <br/><br/>
             <label>Skills:</label>
             <input type='chechbox' name='skill' value={"JAVA"} onChange={handleEmployee}/> <br/><br/>
             <input type='chechbox' name='skill' value={"REACT"} onChange={handleEmployee}/> <br/><br/>
             <input type='chechbox' name='skill' value={"ANGULAR"} onChange={handleEmployee}/> <br/><br/>
             <br/><br/>
             <label>Country:</label>
             <select name='country'>
             <option value={""}>Select</option>
             <option value={"India"}>India</option>
             <option value={"US"}>US</option>
             </select>
        </form>
      
    </div>
  )
}
export default EmployeeInfo;
