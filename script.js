$(document).ready(function(){

let allImages = [
"images/img1.jpg",
"images/img2.jpg",
"images/img3.jpg",
"images/img4.jpg",
"images/img5.jpg",
"images/img6.jpg",
"images/img7.jpg",
"images/img8.jpg",
"images/img9.jpg",
"images/img10.jpg"
];

let images = [];
let cards = [];

let firstCard=null;
let secondCard=null;
let lockBoard=false;

let moves=0;
let matchedPairs=0;

let timer=0;
let timerInterval;
let timerStarted=false;


/* DIFFICULTY SELECT */

$(".difficulty").click(function(){

let level=$(this).data("level");

if(level==="easy") images=allImages.slice(0,6);
if(level==="medium") images=allImages.slice(0,8);
if(level==="hard") images=allImages.slice(0,10);

cards=images.concat(images);

shuffle(cards);

$("#startScreen").hide();
$("#gameArea").show();

createBoard();

});


/* SHUFFLE */

function shuffle(array){
array.sort(()=>Math.random()-0.5);
}


/* CREATE BOARD */

function createBoard(){

$("#gameBoard").empty();

cards.forEach(function(image){

let card=$(`
<div class="card">

<div class="card-inner">

<div class="card-front"></div>

<div class="card-back">
<img src="${image}">
</div>

</div>

</div>
`);

card.attr("data-image",image);

$("#gameBoard").append(card);

});

}


/* CARD CLICK */

$("#gameBoard").on("click",".card",function(){

if(lockBoard) return;
if($(this).hasClass("flipped")) return;

if(!timerStarted){
startTimer();
timerStarted=true;
}

$(this).addClass("flipped");

if(!firstCard){
firstCard=$(this);
return;
}

secondCard=$(this);

moves++;
$("#moves").text(moves);

checkMatch();

});


/* MATCH CHECK */

function checkMatch(){

let img1=firstCard.data("image");
let img2=secondCard.data("image");

if(img1===img2){

$("#matchSound")[0].play();

matchedPairs++;

firstCard=null;
secondCard=null;

if(matchedPairs===images.length){
winGame();
}

}else{

lockBoard=true;

$("#wrongSound")[0].play();

setTimeout(function(){

firstCard.removeClass("flipped");
secondCard.removeClass("flipped");

firstCard=null;
secondCard=null;
lockBoard=false;

},1000);

}

}


/* TIMER */

function startTimer(){

timerInterval=setInterval(function(){

timer++;
$("#timer").text(timer);

},1000);

}


/* WIN */

function winGame(){

clearInterval(timerInterval);

$("#winSound")[0].play();

$("#winMessage").fadeIn();

}


/* PLAY AGAIN */

$("#restartBtn").click(function(){

location.reload();

});

});
