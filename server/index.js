const express =require('express');
const connectMongoDb=require('./connection');
const app=express();

connectMongoDb("mongodb://127.0.0.1:27017/flight_booking_system")
.then(()=>{
    console.log("Connection Succesfull");
})
.catch((er)=>{
    console.log("Error Occured");
})




app.listen(9000,()=>{
    console.log("Server is running on port: 9000");
})



