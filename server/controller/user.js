const mongoose=require('mongoose');
const User=require('../model/user');
const { v4: uuidv4 } = require('uuid');
const { setUser } = require('../services/auth');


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
async function loginUser(req,res){
    const {email,password}=req.body;
    const user= await User.findOne({email,password});
     if (!user) {
        return res.render('login')
    }
    const sessionId=uuidv4();
    setUser(sessionId,user);
    res.cookie('uid',sessionId);
    res.render('homePage',{user});
    


}
module.exports={
    createUser,
    loginUser,
}