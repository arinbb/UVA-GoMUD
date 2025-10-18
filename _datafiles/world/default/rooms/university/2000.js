function onEnter(user, room) {
    if (user.UserId() > 0) {
        user.SendText("Welcome to Bryan Hall 310! You're locked in a windowless classroom.");
        user.SendText("Look around to find items that might help you escape.");
        user.SendText("The glowing orb in the center of the room seems to be watching you.");
    }
}

function onLook(user, room, target) {
    if (target && target.name === "stack of wheelie chairs") {
        user.SendText("You see a stack of ergonomic chairs with wheels. One could be useful for getting around.");
        user.SendText("You could take one to help you move around more efficiently.");
    }
}

function onGet(user, room, item) {
    if (item && item.name === "wheelie chair") {
        user.SendText("You grab a wheelie chair. It's ergonomic and efficient!");
        user.SendText("This might help you unlock the north exit.");
    }
} 