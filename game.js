import { createDeck } from "./deck.js";
import { createPlayers } from "./player.js";

export function createGame(players) {
    return {
        deck: createDeck(),
        discard: [],
        players: createPlayers(players),
        current_player: 1,
        order: 1
    };
}