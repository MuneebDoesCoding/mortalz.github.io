function pswd(){
    var pass = document.getElementById("inp3");

    if(pass.type == "password"){
        pass.type = "text";
        pass.addClass("fa-solid fa-eye");

    }

    else{
        pass.type = "password";
        pass.removeClass("fa-solid fa-eye");

    }
};



function login(){
    email = document.getElementById("inp2").value;
    pw = document.getElementById("inp3").value;
    
    if(email == "web@gmail.com" && pw == "korean"){
        location.href="index.html";
    }
    else{
        alert("Please Try Again");
    }
}