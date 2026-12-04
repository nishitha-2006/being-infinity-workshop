var user=[
    {
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]

let curid=0;

function toggleuser(){
    curid=(curid+1)%user.length;
    var userImage=document.getElementById("user-image");
    var userName=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender")

    userImage.src=user[curid].image;
    userName.innerHTML=user[curid].name;
    userGender.innerHTML=user[curid].gender;
}

function randomuser(){

    fetch("https://randomuser.me/api/")
        .then(function(res){
            return res.json();
        })
        .then(function(data){
            var userImage=document.getElementById("user-image");
            var userName=document.getElementById("user-name");
            var userGender=document.getElementById("user-gender")

            userImage.src=data.results[0].picture.large;
            userName.innerHTML=data.results[0].name.first +" "+data.results[0].name.last;
            userGender.innerHTML=data.results[0].gender;
        })

        .catch(function(err){
            console.log(err);
        })
}

function myrandomuser(){

    fetch("/api/user/randomuser")
        .then(function(res){
            return res.json();
        })
        .then(function(data){
            var userImage=document.getElementById("user-image");
            var userName=document.getElementById("user-name");
            var userGender=document.getElementById("user-gender")

            userImage.src=data.image;
            userName.innerHTML=data.name;
            userGender.innerHTML=data.gender;
        })

        .catch(function(err){
            console.log(err);
        })
}