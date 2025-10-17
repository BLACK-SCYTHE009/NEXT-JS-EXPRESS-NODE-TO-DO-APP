import express from "express";
import cors from "cors";
import { db } from "./dbconnection.js";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/", async (req, res) => {
  try {
    const Mydb = await db();
    const Tasks = Mydb.collection("Todos");
    const Todo = req.body; 
console.log(Todo)
    const insert = await Tasks.insertOne(Todo);

    res.json({
      status: 1,
      msg: "✅ Data inserted successfully!",
      insert,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: 0, msg: "❌ Internal Server Error" });
  }
});

app.get("/Data",async(req,res)=>{
  try{
    const Mydb=await db()
    const Tasks=Mydb.collection("Todos")
 
    const Data=await Tasks.find({}).toArray()
      const ids = Data.map((doc) => doc._id);
    res.json({
      data:Data
    })
console.log("✅ Data sent sucessfully")
  }
  catch(error){
    console.log("❌ Failed to send data")
  }
})
app.delete("/Delete",async(req,res)=>{
  try{
    const Mydb=await db()
    const Tasks=Mydb.collection("Todos")
  
  const { id } = req.body; 
    const del = await Tasks.deleteOne({ Todo: id });
console.log("✅ Data Deleted sucessfully")
  }
  catch(error){
    console.log("❌ Failed to Delete data")
  }
})

app.put("/Update", async (req, res) => {
  try {
    const Mydb = await db();
    const Tasks = Mydb.collection("Todos");
    const { oldTodo, newTodo } = req.body; 
    const update = await Tasks.updateOne(
      { Todo: oldTodo },
      { $set: { Todo: newTodo } }
    );

    if (update.matchedCount === 1) {
      res.json({ status: 1, msg: "✅ Task updated successfully" });
    } else {
      res.json({ status: 0, msg: "❌ Task not found" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: 0, msg: "❌ Failed to update task" });
  }
});


app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
