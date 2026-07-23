let board = [
"",
"",
"",
"",
"",
"",
"",
"",
""
];


let currentPlayer = "X";

let gameOver = false;

let mode = "";


let xScore = 0;
let oScore = 0;


const cells = document.querySelectorAll(".cell");

const message = document.getElementById("message");

const restart = document.getElementById("restart");

const aiMode = document.getElementById("aiMode");

const friendMode = document.getElementById("friendMode");

const menu = document.getElementById("menu");

const game = document.getElementById("game");

const back = document.getElementById("back");



aiMode.onclick = ()=>{

mode="AI";

startGame();

};



friendMode.onclick = ()=>{

mode="FRIEND";

startGame();

};



function startGame(){

menu.style.display="none";

game.style.display="block";

message.innerHTML="Your Turn";
content://com.android.externalstorage.documents/tree/primary%3AAllRecovery::primary:AllRecovery/Script.js


board=[

"",
"",
"",
"",
"",
"",
"",
"",
""

];


cells.forEach(cell=>{

cell.innerHTML="";

});


currentPlayer="X";

gameOver=false;

}



cells.forEach(cell=>{


cell.addEventListener("click",()=>{


let index=cell.dataset.index;



if(board[index]=="" && !gameOver){



makeMove(index,currentPlayer);



if(!gameOver){



if(mode=="AI" && currentPlayer=="X"){


currentPlayer="O";

message.innerHTML="AI Thinking...";


setTimeout(aiMove,500);


}

else{


changePlayer();


}



}


}



});



});



function makeMove(index,player){


board[index]=player;

cells[index].innerHTML=player;


checkWinner();


}



function changePlayer(){


if(currentPlayer=="X"){

currentPlayer="O";

message.innerHTML="O Turn";

}

else{

currentPlayer="X";

message.innerHTML="X Turn";

}


}
function checkWinner(){


let wins=[

[0,1,2],
[3,4,5],
[6,7,8],

[0,3,6],
[1,4,7],
[2,5,8],

[0,4,8],
[2,4,6]

];


for(let combo of wins){


let a=combo[0];
let b=combo[1];
let c=combo[2];


if(board[a] &&
board[a]==board[b] &&
board[a]==board[c]){


gameOver=true;


message.innerHTML=board[a]+" Wins!";


if(board[a]=="X"){

xScore++;

document.getElementById("xScore").innerHTML=xScore;

}

else{

oScore++;

document.getElementById("oScore").innerHTML=oScore;

}


return;


}

}



if(!board.includes("")){

gameOver=true;

message.innerHTML="Draw!";

}

}




function aiMove(){


let empty=[];


for(let i=0;i<board.length;i++){

if(board[i]==""){

empty.push(i);

}

}



let move=findMove("O");



if(move==null){

move=findMove("X");

}



if(move==null){

move=empty[Math.floor(Math.random()*empty.length)];

}



makeMove(move,"O");

if(!gameOver){

currentPlayer="X";

message.innerHTML="Your Turn";

}

}



function findMove(player){

let wins=[

[0,1,2],
[3,4,5],
[6,7,8],

[0,3,6],
[1,4,7],
[2,5,8],

[0,4,8],
[2,4,6]

];


for(let combo of wins){

let values=combo.map(i=>board[i]);

let countPlayer=values.filter(v=>v==player).length;

let empty=combo.find(i=>board[i]=="");


if(countPlayer==2 && empty!==undefined){

return empty;

}

}


return null;

}




restart.onclick=()=>{


board=[

"",
"",
"",
"",
"",
"",
"",
"",
""

];


cells.forEach(cell=>{

cell.innerHTML="";

});


gameOver=false;

currentPlayer="X";

message.innerHTML="Your Turn";


};



back.onclick=()=>{


game.style.display="none";

menu.style.display="block";


};
