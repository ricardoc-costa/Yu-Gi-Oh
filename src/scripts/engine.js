const state = {
    score: {
        playerScore: 0,
        computerScore: 0,
        scoreBox: document.getElementById('score_points'),
    },
    cardSprites: {
        avatar: document.getElementById('card_image'),
        name: document.getElementById('card_name'),
        type: document.getElementById('card_type'),
    },
    fieldCards: {
        player: document.getElementById('player-field-card'),
        computer: document.getElementById('computer-field-card'),
    },

    button: document.getElementById('next-duel'),

    playerSide: {
    player1: "player-cards",
    player1Box: document.getElementById("player-cards"),
    player2: "computer-cards",
    computerBox: document.getElementById("computer-cards"),
}
};


const pathImages = "./src/assets/icons/";
const cardData = [
    {
        id: 0,
        name: 'Blue Eyes White Dragon',
        type: 'Paper',
        img: `${pathImages}dragon.png`,
        winOf: [1],
        loseOf: [2],
    },
    {
        id: 1,
        name: 'Dark Magician',
        type: 'Rock',
        img: `${pathImages}magician.png`,
        winOf: [2],
        loseOf: [0],
    },
    {
        id: 2,
        name: 'Exodia the Forbidden One',
        type: 'Scissors',
        img: `${pathImages}exodia.png`,
        winOf: [0],
        loseOf: [1],
    }
]

async function getRandomCardId(){
    const randomIndex = Math.floor(Math.random() * cardData.length);
    return cardData[randomIndex].id;
}

async function createCardImage(idCard, fieldSide){
    const cardImage = document.createElement('img');
    cardImage.setAttribute("height", "100px");
    cardImage.setAttribute("src", "./src/assets/icons/card-back.png");
    cardImage.setAttribute("data-id", idCard);
    cardImage.classList.add("card");

    if (fieldSide === state.playerSide.player1){
        cardImage.addEventListener('mouseover', () => {
            drawSelectedCard(idCard);
        });
        cardImage.addEventListener('click', () => {
            setCardsField(cardImage.getAttribute("data-id"))
        });
        
    }

    return cardImage;

}

async function setCardsField(cardId){
await removeAllCardsImages();
let computerCardId = await getRandomCardId();

state.fieldCards.player.style.display = "block";
state.fieldCards.computer.style.display = "block";

state.fieldCards.player.src = cardData[cardId].img;
state.fieldCards.computer.src = cardData[computerCardId].img;

let duelResults = await checkDuelResults(cardId, computerCardId);


await updateScore();

await drawButton(duelResults);
}

async function resetDuel() {
    // Esconde as cartas do campo
    state.fieldCards.player.style.display = "none";
    state.fieldCards.computer.style.display = "none";

    // Limpa os boxes antes de redesenhar
    state.playerSide.player1Box.innerHTML = "";
    state.playerSide.computerBox.innerHTML = "";

    // Desativa o botão
    state.button.style.display = "none";
    state.button.innerText = "";

    // Desenha novamente as cartas
    drawCards(5, state.playerSide.player1);
    drawCards(5, state.playerSide.player2);
}

async function drawButton(text){
    state.button.innerText = text;
    state.button.style.display = "block";

}

    async function updateScore(){
        state.score.scoreBox.innerText = `Win: ${state.score.playerScore}  -  Lose: ${state.score.computerScore}`;
    }

async function checkDuelResults(playerCardId, computerCardId){
    let duelResults = "Empate";
    let playerCard = cardData[playerCardId];

    if(playerCard.winOf.includes(computerCardId)){
        duelResults = "Venceu";
        state.score.playerScore ++;
    }

    if(playerCard.loseOf.includes(computerCardId)){
        duelResults = "Perdeu";
        state.score.computerScore ++;
    }

    return duelResults;
}

async function removeAllCardsImages(){
    let {computerBox, player1Box} = state.playerSide;
    let imgElements = computerBox.querySelectorAll("img");
    imgElements.forEach((img) => img.remove());

    imgElements = player1Box.querySelectorAll("img");
       
    imgElements.forEach((img) => img.remove());
}

async function drawSelectedCard(index){
    state.cardSprites.avatar.src = cardData[index].img;
    state.cardSprites.name.innerText = cardData[index].name;
    state.cardSprites.type.innerText = "Attribute: " + cardData[index].type;
}

async function drawCards(CardNumbers, fieldSide){
    for (let i =0; i< CardNumbers; i++){
        const randomIdCard = await getRandomCardId();
        const cardImage = await createCardImage(randomIdCard, fieldSide);

        document.getElementById(fieldSide).appendChild(cardImage);
}
}

function init() {
drawCards(5, state.playerSide.player1);
drawCards(5, state.playerSide.player2);
}

init();