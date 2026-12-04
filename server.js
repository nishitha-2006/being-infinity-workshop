const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());

app.use(express.static("frontend"));

var user=[
    {
        "id":1,
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "id":2,
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]

var nextid=3;

function findid(id)
{
    for(var i=0;i<user.length;i++)
    {
        if(Number(user[i].id)===id)
        {
            return i;
        }
    }
    return -1;
}

app.get("/api/user", function(req,res){
    return res.status(200).json(user);
})

app.get("/api/user/randomuser", function(req,res){
    if(user.length===0)
    {
        return res.status(404).json({"message":"User not found"});
    }
    var randomIndex=Number(Math.floor(Math.random()*user.length));
    return res.status(200).json(user[randomIndex]);
})

app.get("/api/user/:id", function(req,res){
    var id=Number(req.params.id);
    var result=findid(id);
    if(result===-1)
    {
        return res.status(404).json({"message":"User not found with id "+id});
    }
    return res.status(200).json(user[result]);
})

app.post("/api/user", function(req,res)
{
    if(!req.body.name || !req.body.gender){
        return res.status(400).json({"message":"Name and gender are required"});
    }
    var newuser={
        "id":nextid++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image,
    }
    user.push(newuser);
    return res.status(201).json({
        "message":"new user is created",
        "createduser":newuser
    });
})

app.patch("/api/user/:id",function(req,res)
{
    var id=Number(req.params.id);
    var result=findid(id);
    var newuser={
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image,
    }
    if(result===-1)
    {
        return res.status(404).json({"message":"user not found"});
    }
    if(req.body.name)
        user[result].name=req.body.name;
    if(req.body.gender)
        user[result].gender=req.body.gender;
    if(req.body.image)
        user[result].image=req.body.image;
    return res.json({"message":"user updated",
        "updateduser":newuser});
})

app.delete("/api/user/:id",function(req,res){
    var id=Number(req.params.id);
    var result=findid(id);
    if(result===-1)
    {
        return res.status(404).json({"message":"user not found with id"+id});
    }
    user.splice(result,1);
    return res.status(200).json({
        "message":"user deleted successfully",
        "deleteduser":user[result]
    });
})

app.listen(port, function(){
    console.log("Server is running on : http://localhost:"+port);
})