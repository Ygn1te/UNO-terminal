import * as actions from "./actions.js";
import { prompt } from "prompt-sync";

export function skip(game) {
    actions.nextTurn(game);
}

export function reverse(game) {
    game.order = -game.order;
}

export function draw2(game) {
    actions.drawCard(2, game.players[game.current_player], game);
}

export function wild(game) {
    let input = "";
    while (!["red", "gree", "blue", "yellow"].includes(input)) {
        input = prompt("Chose a color : ").toLowerCase();
    }
    game.wild_color = input;
}

export function draw4(game) {
    actions.drawCard(4, game.players[game.current_player], game);
    wild(game);
}