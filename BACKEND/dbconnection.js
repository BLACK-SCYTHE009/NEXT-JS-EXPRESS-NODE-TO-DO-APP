import { MongoClient } from "mongodb";
const uri="mongodb+srv://BLACK:Kushal%40khanal69@cluster0.ahcnmcy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
const Newinstance= new MongoClient(uri)
let db=async()=>{
    try{
        await Newinstance.connect()
        let Database=Newinstance.db("LIFE-IS-NOT-GAY")
        return Database
    }
    catch(error){
        console.log("Status 401 Error-Bitch")
    }
}
export {db}