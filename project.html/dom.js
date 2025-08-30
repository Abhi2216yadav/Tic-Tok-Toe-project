const URL = "https://official-joke-api.appspot.com/random_joke";

const btn = document.querySelector("#btn");
const factpara = document.querySelector("#fact");
const factpara2 = document.querySelector("#fact2");

const getfacts = async() => {
    console.log("Getting data...");
    let responce = await fetch(URL);
    console.log(responce);
    let data = await responce.json();
    factpara.innerText = data.setup;
    factpara2.innerText = data.punchline;  
};

btn.addEventListener("click",getfacts); 