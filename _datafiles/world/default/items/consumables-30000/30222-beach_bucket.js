function onCommand_use(user, item, room) {
    // The beach bucket is a fixed container - it cannot be picked up
    // Players can put items into it, and when 2 items are present, it will unlock the north door
    user.SendText("The beach bucket is a fixed container. You can put items into it, but it cannot be moved.");
    return true;
}

function onCommand_get(user, item, room) {
    // Prevent the beach bucket from being picked up
    user.SendText("The beach bucket is firmly attached to the ground and cannot be moved.");
    return true;
}
