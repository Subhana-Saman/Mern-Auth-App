const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express()


// Middleware

app.use(express.json());
app.use(cors())

// Connect to MongoDB

mongoose.connect("mongodb://localhost:27017/authDB")
.then(()=>console.log("Connected to MongoDB"))
.catch((err)=>console.log(err))

//Models & Schema

const userSchema = new mongoose.Schema({
    username:String,
    email:String,
    password:String
})

const User = new mongoose.model("User",userSchema)

//Signup Route
app.post("/signup", async(req,res)=>{
    const {username,email,password} =req.body
    const user =new User({ username, email,password })
    await user.save()
    res.json({message:"User registered successfully"})
})


//Login Route

app.post("/login", async (req, res) => { 
const { username,email, password } = req.body; 
const user = await User.findOne({ email, password }); 
if (user) { 
res.json({ message: "Login Success" }); 
} else { 
res.json({ message: "Invalid Credentials" }); 
} 
}); 

// Server
app.listen(5000, () => { 
console.log("Server running on port 5000"); 
}); 