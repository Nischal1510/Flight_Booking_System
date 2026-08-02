const mongoose=require('mongoose');
const User=require('../model/user');

async function createUser(req,res){
    const body=req.body;
    const newUser=await User.create({
        name:body.name,
        email:body.email,
        phone:body.phone,
        password:body.password,
    })
    res.render('login');

}

module.exports={
    createUser,
}