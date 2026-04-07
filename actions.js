export function playCard(card_index, player_name, game) {
    const card = game.player.name
    game.discard.push(game.players[game.current_player].hand)
}