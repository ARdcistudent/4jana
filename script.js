const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const gameContainer = document.getElementById("gameContainer");
const puzzle = document.getElementById("puzzle");
const progress = document.getElementById("progress");
const resetBtn = document.getElementById("resetBtn");
const successMessage = document.getElementById("successMessage");
const music = document.getElementById("music");

const SIZE = 4;
const IMAGE = "./assets/jana.jpg";

let order = [];

startBtn.addEventListener("click", () => {

    music.play();

    startScreen.classList.add("hidden");
    gameContainer.classList.remove("hidden");

    loadPuzzle();
});

resetBtn.addEventListener("click", () => {

    localStorage.removeItem("birthdayPuzzle");

    order = [];

    for(let i=0;i<16;i++){
        order.push(i);
    }

    shuffle(order);

    savePuzzle();

    renderPuzzle();

});

function loadPuzzle(){

    const saved = localStorage.getItem("birthdayPuzzle");

    if(saved){

        order = JSON.parse(saved);

    }else{

        for(let i=0;i<16;i++){
            order.push(i);
        }

        shuffle(order);

        savePuzzle();
    }

    renderPuzzle();
}

function savePuzzle(){

    localStorage.setItem(
        "birthdayPuzzle",
        JSON.stringify(order)
    );
}

function renderPuzzle(){

    puzzle.innerHTML = "";

    order.forEach((pieceIndex, currentPosition) => {

        const tile = document.createElement("div");

        tile.className = "tile";

        tile.style.backgroundImage = `url(${IMAGE})`;

        const x = pieceIndex % SIZE;
        const y = Math.floor(pieceIndex / SIZE);

        tile.style.backgroundPosition =
            `${x * 33.33}% ${y * 33.33}%`;

        tile.draggable = true;

        tile.dataset.index = currentPosition;

tile.addEventListener("click", tileClick);

        puzzle.appendChild(tile);
    });

    updateProgress();
}

let selectedIndex = null;

function tileClick(){

    const currentIndex = Number(this.dataset.index);

    if(selectedIndex === null){

        selectedIndex = currentIndex;

        renderPuzzle();

        const tiles = document.querySelectorAll(".tile");
        tiles[currentIndex].style.outline =
            "4px solid #ff4d8d";

        return;
    }

    [order[selectedIndex], order[currentIndex]] =
    [order[currentIndex], order[selectedIndex]];

    selectedIndex = null;

    savePuzzle();

    renderPuzzle();

    checkWin();
}

function updateProgress(){

    let correct = 0;

    order.forEach((value,index)=>{

        if(value === index){
            correct++;
        }

    });

    progress.innerText =
        `${correct} / 16 Teile richtig`;
}

function checkWin(){

    let solved = true;

    order.forEach((value,index)=>{

        if(value !== index){
            solved = false;
        }

    });

    if(solved){

        successMessage.classList.remove("hidden");

        createHearts();
    }
}

function createHearts(){

    setInterval(()=>{

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = "❤️";

        heart.style.left = Math.random()*100+"vw";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },6000);

    },250);

}

function shuffle(array){

    for(let i=array.length-1;i>0;i--){

        const j = Math.floor(Math.random()*(i+1));

        [array[i],array[j]] =
        [array[j],array[i]];
    }

}