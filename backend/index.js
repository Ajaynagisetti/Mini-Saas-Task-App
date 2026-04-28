const express=require('express')
const cors=require("cors")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const mysql=require("mysql2/promise")

const app=express()
app.use(cors())
app.use(express.json())

const db=mysql.createPool({
    host:process.env.DB_HOST || "localhost",
    user:process.env.DB_USER || "root",
    password:process.env.DB_PASSWORD || "backend",
    database:process.env.DB_NAME || "sample",
    waitForConnections:true,
    connectionLimit:10,
    queueLimit:0,
})

const intilizeServerToDatabase=async()=>{
    try{
        const connection=await db.getConnection()
        console.log("server is connected")
        connection.release()
        const PORT = process.env.PORT || 4000
        app.listen(PORT,()=>{
            console.log(`server is running on ${PORT}`)
        })
    }catch(err){
        console.log(`this is the error, ${err.message}`)
    }
}

intilizeServerToDatabase()

app.post("/register", async(request,response)=>{
    const {username,email,password,age,gender}=request.body
    const hashedPassword=await bcrypt.hash(password,10)
    try{
        const [mail]=await db.query(`select * from usersdata where  email=?`,[email])
        const [user]=await db.query(`select * from usersdata where username=?`,[username])
        if(mail.length===0 && user.length===0){
            const [rows]=await db.query(`insert into usersdata(email,username,password,age,gender) values (?,?,?,?,?)`,[email,username,hashedPassword,parseInt(age),gender])
            response.status(200).json({message:"user add successfully"})
        }
        else if (mail.length!==0 && user.length!==0){
            response.status(400).json({message:"Username and Email already exist"})
        }else if (mail.length!==0){
            response.status(400).json({message:"Email already exist"})
        }else if(user.length!==0){
            response.status(400).json({message:"Username already exist"})
        }
    }catch(err){
        console.log(err.message)
        response.status(500).json(`the error is, ${err.message}`)
    }
})

app.post('/login',async(request,response)=>{
    const {username,password}=request.body
    try{
        const [user]=await db.query(`select * from usersdata where username=?`,[username])
        if(user.length===0){
            response.status(400).json({message:"username doesn't exist"})
        }else{
            const comparePass=await bcrypt.compare(password,user[0].password)
            if(comparePass){
                const payload={
                    username:username
                }
                const token= jwt.sign(payload,process.env.JWT_SECRET || "KEY")
                response.json({jwt_token:token})
            }else{
                response.status(400).json({message:"Incorrect password"})
            }
        }
    }catch(err){
        response.status(500).json({message:`this error is , ${err.message}`})
    }
})

const middleware=async(request,response,next)=>{
    let  token
    const autho=request.headers["authorization"]
    
    if(autho!==undefined){
        token=autho.split(" ")[1]
    }
    if(token===undefined){
        response.status(401).json({message:"invalid jwt token"})
    }else{
        jwt.verify(token,process.env.JWT_SECRET || "KEY",async(error,payload)=>{
            if(error){
                response.status(401).json({message:"Invalid JWT Token"})
            }else{
                const {username}=payload
                 request.username=username
                 next()
            }
        })
    }
}

app.get("/",middleware, async(request,response)=>{
    const {username}=request
    try{
        const [data]=await db.query(`select * from tasks where username=?`,[username])
        response.status(200).json({username,taskList:data})
    }catch(e){
        response.status(500).json(`their is a server error, ${e.message}`)
    }
})

app.post("/addTask",middleware,async(request,response)=>{
    const {username}=request
    const {id,task,status}=request.body
    try{
        const [res]=await db.query(`insert into tasks(id,task,status,username) values(?,?,?,?)`,[id,task,status,username])
        response.status(200).json(`task added successfully`)
    }catch(e){
        response.status(500).json({message:`this error is , ${e.message}`})
    }
})

app.delete("/deleteTask",middleware,async(request,response)=>{
    const {username}=request
    const {id}=request.body
    try{
        const [res]=await db.query(`delete  from tasks where id=? and username=?`,[id,username])
        response.status(200).json(`deleted successfully`)
    }catch(e){
        response.status(500).json({message:`this error is , ${e.message}`})
    }
})

app.put("/updateTask",middleware,async(request,response)=>{
    const {username}=request
    const {id,status}=request.body
    try{
        const [res]=await db.query('update tasks set status=? where id=? and username=?',[status,id,username])
        response.status(200).json("updated successfully")
    }catch(e){
        response.status(500).json({message:`this error is, ${e.message}`})
    }
})