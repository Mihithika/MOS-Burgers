function showSignup(){

    document.querySelectorAll(".login-card")[0]
    .classList.add("hidden");

    document.getElementById("signupCard")
    .classList.remove("hidden");
}

function hideSignup(){

    document.querySelectorAll(".login-card")[0]
    .classList.remove("hidden");

    document.getElementById("signupCard")
    .classList.add("hidden");
}

/* SIGN UP */

function signup(){

    const username =
    document.getElementById("signupUsername").value;

    const password =
    document.getElementById("signupPassword").value;

    if(!username || !password){

        alert("Fill all fields");
        return;
    }

    const user = {

        username,
        password
    };

    localStorage.setItem(
        "mosUser",
        JSON.stringify(user)
    );

    alert("Account Created!");

    hideSignup();
}

/* LOGIN */

function login(){

    const username =
    document.getElementById("loginUsername").value;

    const password =
    document.getElementById("loginPassword").value;

    const savedUser =
    JSON.parse(
        localStorage.getItem("mosUser")
    );

    if(
        savedUser &&
        username === savedUser.username &&
        password === savedUser.password
    ){

        /* LOGIN STATUS */

        localStorage.setItem(
            "loggedIn",
            true
        );

        /* SAVE CURRENT USER */

        localStorage.setItem(
            "currentUser",
            username
        );

        /* REDIRECT */

        window.location.href =
        "index.html";
    }
    else{

        alert("Invalid Username or Password");
    }
}