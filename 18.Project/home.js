let user = localStorage.getItem("signupName");


console.log(user);

let h2 = document.createElement("h2");
h2.innerText = user;


let right = document.querySelector(".right");
right.prepend(h2);


let users = [];

let getData = async () => {
    try {
        let res = await fetch("https://api.github.com/users");
        let data = await res.json();

        users = data;   // store in global array

        displayUser(data);
    }
    catch (err) {
        console.log(err);
    }
};

getData();


// ======================
// DISPLAY USERS
// ======================
let displayUser = (data) => {

    let main = document.querySelector("main");
    main.innerHTML = "";  // clear old cards

    data.map((ele) => {

        let div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <img src="${ele.avatar_url}">
            <h2>${ele.login}</h2>
        `;

        main.append(div);
    });
};


// ======================
// SEARCH FUNCTIONALITY
// ======================
let search = document.querySelector("input");

search.addEventListener("input", (e) => {
    let value = e.target.value.toLowerCase();

    let filterData = users.filter((ele) => {
        return ele.login.toLowerCase().includes(value);
    });

    displayUser(filterData);  // FIXED
});


// ======================
// LOGOUT
// ======================
let logout = document.querySelector("button");

logout.addEventListener("click", () => {
    open('./signup.html');
});
