
let player = {
    name: 'Per',
    chips: 250
}
let cards = [];
let sum = 0;
let hasBlackJack = false;
let isAlive = false;
let message = "";
let message_el = document.getElementById("message");
let sum_el = document.querySelector("#sum");
let card_el = document.querySelector("#cards");
let player_el = document.getElementById('player-el');
let game_started = false;

player_el.textContent = `${player.name}: $ ${player.chips}`;

function getRandomCard() {
    let random_number = Math.floor((Math.random() * 13) + 1);
    if (random_number === 1) {
        return 11;
    } else if (random_number > 10) {
        return 10;
    }
    else {
        return random_number;
    }
}

function startGame() {
    if (!game_started) {
        isAlive = true;
        let first_card = getRandomCard();
        let second_card = getRandomCard();
        cards.push(first_card);
        cards.push(second_card);
        sum = first_card + second_card;
        card_el.textContent = "Cards: ";
        renderGame();
    }
    game_started = true;
}

function renderGame() {

    if (sum <= 20) {
        message = 'Do you want to draw a new card?';
    }
    else if (sum === 21) {
        message = 'You\'ve got Blackjack!';
        hasBlackJack = true;
    }
    else {
        message = 'You\'re out of the game!';
        isAlive = false;
    }
    message_el.textContent = message;
    sum_el.textContent = `Sum: ${sum}`;

    card_el.textContent = "Cards: ";
    for (let card = 0; card < cards.length; card++) {
        card_el.textContent += cards[card] + " ";
    }

}

function newCard() {
    if (isAlive && hasBlackJack === false) {
        let new_Card = getRandomCard();
        sum += new_Card;
        cards.push(new_Card);
        renderGame();
    }
}