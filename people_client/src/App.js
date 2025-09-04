//Step 1 Import React,Hooks,axios
//Step 2: Backend API:URL address
//Step 3: App component Define
//Step 4: Read the values from Express
//Step 5: Render

//Step 1: Imports

import React, { useEffect, useState } from 'react'
import axios from "axios";

const API="http://localhost:4000";
//Step 2: backend API server
const App = () => {
  //State variable to store the values
  const [people,setPeople]=useState([]);

  const[form,setForm]=useState({name:"",age:""});

  async function load() {
    //Ask backend to give datas
    const res=await axios.get(`${API}/`);

    setPeople(res.data);
  }
  useEffect(() =>{
    load();
  },[]);
  async function addPerson(e){
    e.preventDefault();

    if(!form.name || !form.age)
      return alert("Enter name & Age");

    const res = await axios.post(`${API}/`, {
      name: form.name,
      age: Number(form.age)
    });
    setPeople([...people, res.data]);
    setForm({name:"",age:""});
  }


  return (
    <div style={{fontFamily:"sans-serif",maxWidth :520, margin:'auto'}}>
      <h1>List of Peoples</h1>  

    <form onSubmit={addPerson}>
    <input type='text' placeholder='Enter Name' value={form.name}
    onChange={ e=> setForm({...form,name:e.target.value})}  required/>

    <input type='number' placeholder='Enter Age' value={form.age}
    onChange={ e=> setForm({...form,age:e.target.value})} required />
    <button>Add User</button>


      
    </form>


      {people.length === 0? (
        <p>No People Found.</p>
      ) : (
        <ul>
         {people.map(p => (
           <li key={p._id}>
            <strong>{p.name}</strong> -age {p.age}
           </li>
         ))}
        </ul>
      )}



    </div>
  )
}

export default App