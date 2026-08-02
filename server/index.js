const express =require('express');
const connectMongoDb=require('./connection');
const cookieParser=require('cookie-parser');
const path=require('path');
const app=express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.set('view engine', 'ejs');
app.set('views', path.resolve('./server/views'));
const router=require('./routes/staticRouter');
const USerRouter=require('./routes/user');
connectMongoDb("mongodb://127.0.0.1:27017/flight_booking_system")
.then(()=>{
    console.log("Connection Succesfull");
})
.catch((er)=>{
    console.log("Error Occured");
})


app.use('/',router);

app.use('/user',USerRouter);
app.listen(9000,()=>{
    console.log("Server is running on port: 9000");
})



