"use client"


import {Save,Pencil,Trash,X} from "lucide-react"
import React, { use } from 'react'
import { useState, useEffect } from 'react'
import { toast } from "react-toastify"

const HOME = () => {

  const [Todo, SetTodo] = useState([])
  const [Text, SetText] = useState("")
  const[Visible,SetVisible]=useState(false)
  const[EditingIndex,SetEditingIndex]=useState(null)
const[EditingText,SetEditingText]=useState("")
const[id,Setid]=useState(null)
const  Task=()=>{
    if(Visible){
    return(
      <section className="flex justify-center">
      <main className="flex  gap-4">  
           <input type="text" name="" id="" value={Text}

onChange={(e)=>{
  SetText(e.target.value)

}
} className='border rounded-lg mt-1.5 py-1.5  px-1' placeholder='ENTER A TASK ...'/>

<button onClick={()=>{
  List()
   sendTobackend()

}} ><Save className=" "/> </button>
<button onClick={()=>{
  
  SetText("")
 
}}>
  <Trash/>
</button>
<button onClick={()=>{
  SetVisible(false)
  SetText("")
 
}}>
  <X/>
</button>

</main>
 </section>
    )
  }
}

const List=()=>{

if(Text.trim()!==""){
  SetTodo([...Todo,Text])
SetVisible(false)
SetText("")
toast.success("✅ Todo added successfully!")
 
  

}
else{
toast.error("❌ Todo cannot be empty!")
  
}

}

const StartEditing=(x)=>{
SetEditingIndex(x)
SetEditingText(Todo[x])
}
const SaveEdit = (index) => {
  if (EditingText.trim() === "") {
    toast.error("❌ Todo cannot be empty!");
    return;
  }

  const oldTodo = Todo[index];        
  const updatedTodos = [...Todo];     
  updatedTodos[index] = EditingText;  
  SetTodo(updatedTodos);              
  SetEditingIndex(null);              
  SetEditingText("");                 

  // Send the update to backend
  updateBackend(oldTodo, updatedTodos[index]);

  toast.success("✅ Todo updated successfully!");
};

const Delete=(j)=>{
  if(j>-1){
 const updated = Todo.filter((_, index) => index !== j);
SetTodo(updated);
Fetchid(Todo[j])
toast.info("🗑️ Task deleted successfully!");
 
  }
  
}

useEffect(()=>{
const fetchdata=async()=>{
try{
const res=await fetch("http://localhost:5000/Data",{
  method:"GET",
  headers:{
    "Content-Type":"application/json"
  },
})
const xor=await res.json()
const Data=xor["data"]

   const cleanData = Data.map((item) => item.Todo);
        SetTodo(cleanData);
        Setid(ids)
console.log("✅ Data Fetached Sucessfully From Backend")
}
catch(error){
console.log(" ❌  An Error occured while fetching Data from Backend")
}
}
fetchdata()
},[])
const sendTobackend = async () => {
  const Todos = { Todo: Text };
  try {
    const response = await fetch("http://localhost:5000/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(Todos), // same as { Todo: Todo }
    });

    const data = await response.json();
    console.log("Backend response:", data);

    if (data.status === 1) {
      toast.success("✅ Synced with backend!");
    } else {
      toast.error("❌ Backend error occurred!");
    }
  } catch (error) {
    console.error("Error:", error);
    toast.error("⚠️ Failed to reach backend!");
  }
};


const Fetchid=async(x)=>{
try{
const res=await fetch("http://localhost:5000/Delete",{
  method:"DELETE",
  headers:{
    "Content-Type":"application/json",
  },
  body:JSON.stringify({
    id:x
  })
})



}
catch(error){

}
}

const updateBackend = async (oldTodo, newTodo) => {
  try {
    const res = await fetch("http://localhost:5000/Update", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ oldTodo, newTodo }),
    });

    const data = await res.json();
    if (data.status === 1) {
      toast.success("✅ Task updated on backend!");
    } else {
      toast.error("❌ Failed to update task on backend");
    }
  } catch (error) {
    toast.error("⚠️ Could not reach backend");
  }
};

  
  return (
    <>
        <main className="border ">
        <section>
          <div className="flex justify-center gap-36">
            
         
<h1>TASKS </h1> 
<button className='bg-black text-white px-1.5 py-1 rounded-md' onClick={()=>{
  SetVisible(true)
 
}}>ADD TASK</button>
</div>
{Task()}

        </section>
        <section className="flex justify-center ">
<ul className=" flex-col gap-3  px-4 mt-5 mr-7 font-extrabold text-lg ">
  {
    Todo.map((t,i)=>(
<li key={i} className=" my-2 xoi rounded-lg flex gap-4 py-2 px-2 ">
  {
    EditingIndex===i ? (
      <>
      <input type="text" 
      value={EditingText}
      onChange={(e)=>{
        SetEditingText(e.target.value)
           
      }
   
  }
  className="border rounded-lg py-1 px-1"
      
      
      
      />
      <button onClick={()=>{
        SaveEdit(i)
        sendTobackend()
      }}>
        
        <Save/>
      </button>
      </>
    ):(
      <>
      {t}
       <section className="flex gap-4 bg-white ml-auto">
                    <button onClick={() => StartEditing(i)}><Pencil /></button>
<button onClick={()=>{Delete(i)
  Fetchid(Todo[i])
}


}><Trash/></button>                 
                  </section>
      </>
    )
  }


</li>


    ))
  }

</ul>
 
        </section>
      </main>



    </>
  )
 
}


export default HOME

