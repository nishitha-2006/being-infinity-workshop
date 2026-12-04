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

// app.delete("/api/user/:id",function(req,res){
//     var id=Number(req.params.id);
//     var result=findid(id);
//     if(result===-1)
//     {
//         return res.status(404).json({"message":"user not found with id"+id});
//     }
//     return res.status(200).json({
//         "message":"user deleted successfully",
//     });
// })

app.listen(port, function(){
    console.log("Server is running on : http://localhost:"+port);
})