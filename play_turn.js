import * as actions from "./actions.js";

export function playTurn(game) {
    player = game.players[game.current_player];

    for (let i = 0; i <= player.length; i++) {
        console.log(`${i + 1} - ${player.hand[i].value} ${player.hand[i].color}`);
    }
    console.log(`${player.hand[player.hand.length() + 1]} - draw`);

    let input = "";
    while (![...Array.keys()].map(() => i += 1)) {
        
    }
}