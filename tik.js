let boxex = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGamebun=document.querySelector("#new-btn");
let msgContianer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO = true;
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame=()=>{
    turnO=true;
    enableBoxes();
    msgContianer.classList.add("hide");


}

boxex.forEach(box => {
    box.addEventListener("click", () => {
    
        if(turnO === true){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="x";
            turnO=true;
        }
        box.disabled=true;

        checkwinner();

    });
});

const disableBoxes = ()=>{
    for(let box of boxex){
        box.disabled=true;
    }
}

const enableBoxes = ()=>{
    for(let box of boxex){
        box.disabled=false;
        box.innerText="";
    }
}





const shoWinner=(winner)=>{
    msg.innerText=`Congratulation, Winner is ${winner}`
    msgContianer.classList.remove("hide");
    disableBoxes();
}

const checkwinner=()=>{
    for(let pattern of winPatterns){
        // console.log(pattern[0],pattern[1],pattern[2]);
        // console.log(boxex[pattern[0]].innerText,boxex[pattern[1]].innerText,boxex[pattern[2]].innerText);
        let pos1val=boxex[pattern[0]].innerText;
        let pos2val=boxex[pattern[1]].innerText;
        let pos3val=boxex[pattern[2]].innerText;

        if(pos1val !="" && pos2val != "" && pos3val!=""){
            if(pos1val == pos2val &&pos2val==pos3val){
             
    
                shoWinner(pos1val);
            }
        }
    }
}


newGamebun.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);