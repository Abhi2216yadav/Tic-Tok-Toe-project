let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");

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

const resetGame = () => {
    turnO = true;
    enableBoxe();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) =>{
    box.addEventListener("Click", () => {
        console.log("Box was cliken");
        if (turnO){
            box.innerText= "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
         box.disabled = true;
        checkWinner();
    });
});

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const checkWinner = () =>{
    for(let pattern of winPatterns){
        let pos1Val = boxes[pattern[0]].innnerText;
        let pos2Val = boxes[pattern[1]].innnerText;
        let pos3Val = boxes[pattern[3]].innnerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            console.log("Winner",pos1Val);
        }
    }
};