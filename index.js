const express = require('express');
const fs = require('node:fs');

const app = express();

const port = 3000;

app.listen(port, () => {
    console.log("application start at port ", port);
})

app.post('/user', express.json(), (req, res, next) => {
    oldData = JSON.parse(fs.readFileSync("./users.json"))
    for (let i = 0; i < oldData.length; i++) {
        if (oldData[i]?.email === req.body.email) {
            return res.status(404).json({ message: "email already exists.", success: false })
        }
    }
    oldData.push(req.body)
    fs.writeFileSync("./users.json", JSON.stringify(oldData))
    return res.status(201).json({ message: "user added successfully.", success: true })
})

app.patch('/user/:id', express.json(), (req, res, next) => {
    const { id } = req.params
    oldData = JSON.parse(fs.readFileSync("./users.json"))
    const userId = oldData.findIndex((user) => {
        return user.id == id
    })
    if (userId == -1) {
        return res.status(400).json({ message: "user ID not found.", success: false })
    }
    oldData[userId].age = req.body.age
    fs.writeFileSync("./users.json", JSON.stringify(oldData))
    return res.status(200).json({ message: "user age updated successfully.", success: true })
})

app.delete('/user/:id', express.json(), (req, res, next) => {
    const { id } = req.params
    oldData = JSON.parse(fs.readFileSync("./users.json"))
    const userId = oldData.findIndex((user) => {
        return user.id == id
    })
    if (userId == -1) {
        return res.status(400).json({ message: "user ID not found.", success: false })
    }
    oldData.splice(userId, 1);
    fs.writeFileSync("./users.json", JSON.stringify(oldData))
    return res.status(200).json({ message: "user deleted successfully.", success: true })
})

app.get('/user/getByName', express.json(),(req,res,next)=>{
    const userName = req.query.name
    
    let oldData = JSON.parse(fs.readFileSync('./users.json'))
    oldData = oldData.filter((user)=>{return userName.toLowerCase().trim() == user.name.toLowerCase().trim()})
    if (oldData.length == 0) {
        return res.status(400).json({message: "user name not found" , success: false})
    }
    return res.status(200).json({success : true , data : oldData})
    
})

app.get('/user', express.json(),(req,res,next)=>{
    
    let oldData = JSON.parse(fs.readFileSync('./users.json'))
    if (oldData.length == 0) {
        return res.status(200).json({message: "there is no users"})
    }
    return res.status(200).json({success : true , data : oldData})
    
})

app.get('/user/filter', express.json(),(req,res,next)=>{
    const userAge = req.query.minAge    
    let oldData = JSON.parse(fs.readFileSync('./users.json'))
    oldData = oldData.filter((user)=>{return userAge <= user.age})
    if (oldData.length == 0) {
        return res.status(400).json({message: "no user found" , success: false})
    }
    return res.status(200).json({success : true , data : oldData})
    
})

app.get('/user/:id', express.json(), (req, res, next) => {
    const { id } = req.params
    oldData = JSON.parse(fs.readFileSync("./users.json"))
    const userId = oldData.findIndex((user) => {
        return user.id == id
    })
    if (userId == -1) {
        return res.status(400).json({ message: "user ID not found.", success: false })
    }
    return res.status(200).json({ success: true , data:  oldData[userId]})
})