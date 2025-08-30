let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;//playerX ,playerO

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8],
];

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

// Add event listeners for reset buttons
resetbtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);

boxes.forEach((box) =>{
    box.addEventListener("click", () => {
        console.log("Box was clicked");
        if (turnO){
            box.innerText= "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
         box.disabled = true;//we can fill O or X only one time in a box
        checkWinner();
    });
});

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () =>{
    for(let pattern of winPatterns){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                console.log("Winner",pos1Val);
                showWinner(pos1Val);
                return;
            }
        }
    }
    
    // Check for draw
    let isDraw = true;
    for(let box of boxes){
        if(box.innerText === ""){
            isDraw = false;
            break;
        }
    }
    if(isDraw){
        msg.innerText = "It's a Draw!";
        msgContainer.classList.remove("hide");
    }
};
//for changing the theme dark to light
// let modebtn = document.querySelector(".modebtn");
// let body = document.querySelector("body");
// let curMode = "light";
//<button class="modebtn"> change mode</button>
// modebtn.addEventListener("click", () => {
//     if(curMode === "light"){
//         curMode = "dark";
//         document.querySelector("body").style.background = "black";
//     }else {
//         curMode = "light";
//         document.querySelector("body").style.background = "white";
//     }
//     console.log(curMode);
// });