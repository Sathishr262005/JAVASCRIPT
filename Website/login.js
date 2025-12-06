let form = document.querySelector("form");

form.addEventListener("Submit", (e) => {
    e.preventDefault();

    // let loginEmail = document.getElementById("loginEmail").value;
    // let loginPass = document.getElementById("loginPass").value;
    // console.log(loginEmail,loginPass);

    // getting data from localstorage
    let signupEmail = localStorage.getItem("signupEmail");
    let signupPass = localStorage.getItem("signupPass");

    console.log(signupEmail,signupPass)

    // if (loginEmail === signupEmail && loginPass === signupPass) {
    //     alert("Login done successfully!!!");
    //     window.location.href = "./task1.html"; 
    // } else {
    //     alert("Incorrect Email or Password");
    // }
});




