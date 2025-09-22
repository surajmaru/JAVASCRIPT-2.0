let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-button");

let newgamebtn = document.querySelector("#new-btn");
let msg = document.querySelector("#msg");
let msgContainer = document.querySelector(".msg-container");
let draw = document.querySelector("#draw");



let turno = true // playerX, playerO;


let count = 0 ;


let winPatterns = [

[0,1,2],[3,4,5],[6,7,8],
[0,3,6],[1,4,7],[2,5,8],
[0,4,8],[2,4,6]


];


let newgame = ()=>{

turno = true;
enablebox();
msgContainer.classList.add("hide");

count = 0;

draw.innerHTML  = "";
}


boxes.forEach((box)=>{


    box.addEventListener("click", ()=>{
    if (turno) {
        box.innerHTML = "O";
        turno = false;
    }else{

        box.innerHTML = "X";
        turno = true;
    }
    box.disabled = true;

    checkWinner();


    
    } ); 



    box.addEventListener("click", ()=>{
       
        count++;
        if(count === 9){
            draw.innerHTML = "The Match Is Draw";
            msg.innerHTML = "";
        }
    })
    

});



let disablebox = ()=>{

    for (let box of boxes){

        box.disabled = true;
    }
}


let enablebox = ()=>{

    for (let box of boxes){

        box.disabled = false;
        box.innerText = "";
    }
}



let showWinner = (winner)=>{

msg.innerText = `The winner is ${winner}`;
msgContainer.classList.remove("hide")
disablebox();

};

const checkWinner = ()=>{

for(let  Pattern of winPatterns ){

let posVal1 = boxes[Pattern[0]].innerText;
let posVal2 = boxes[Pattern[1]].innerText;
let posVal3 = boxes[Pattern[2]].innerText;

if( posVal1 != "" && posVal2 != "" && posVal3 != "" ){


    if(  posVal1 === posVal2 && posVal2 === posVal3 ){


        showWinner(posVal1);

    }
}



}

};


//newgamebtn.addEventListener("click", newgame);
resetbtn.addEventListener("click", newgame);


