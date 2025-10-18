function onCommand_push(user, item, room) {
    
    // Check if the next word is "play"
    var args = user.GetCommandArgs();
    if (args.length < 2 || args[1] !== "play") {
        return false; // Let the default push command handle it
    }
    
    // This is "push play" - start the projector!
    SendUserMessage(user.UserId(), "You push the play button on the projector. It whirs to life and begins projecting text onto the screen.");
    room.SendText(user.GetCharacterName(true) + " pushes the play button on the projector, which whirs to life and begins projecting text onto the screen.", user.UserId());
    
    // Start typing out lorem ipsum with a slight delay between lines
    setTimeout(function() {
        room.SendText("The projector screen displays:", user.UserId());
    }, 1000);
    
    setTimeout(function() {
        room.SendText("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", user.UserId());
    }, 2000);
    
    setTimeout(function() {
        room.SendText("Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.", user.UserId());
    }, 3500);
    
    setTimeout(function() {
        room.SendText("Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.", user.UserId());
    }, 5000);
    
    setTimeout(function() {
        room.SendText("Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", user.UserId());
    }, 6500);
    
    setTimeout(function() {
        room.SendText("Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.", user.UserId());
    }, 8000);
    
    setTimeout(function() {
        room.SendText("The projector continues to cycle through various lorem ipsum passages, creating a mesmerizing display of classical Latin text.", user.UserId());
    }, 9500);
    
    return true; // We handled the command
}

function onCommand_play(user, item, room) {
    
    // Alternative: just "play" command
    SendUserMessage(user.UserId(), "You press the play button on the projector. It whirs to life and begins projecting text onto the screen.");
    room.SendText(user.GetCharacterName(true) + " presses the play button on the projector, which whirs to life and begins projecting text onto the screen.", user.UserId());
    
    // Start typing out lorem ipsum with a slight delay between lines
    setTimeout(function() {
        room.SendText("The projector screen displays:", user.UserId());
    }, 1000);
    
    setTimeout(function() {
        room.SendText("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", user.UserId());
    }, 2000);
    
    setTimeout(function() {
        room.SendText("Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.", user.UserId());
    }, 3500);
    
    setTimeout(function() {
        room.SendText("Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.", user.UserId());
    }, 5000);
    
    setTimeout(function() {
        room.SendText("Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", user.UserId());
    }, 6500);
    
    setTimeout(function() {
        room.SendText("Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.", user.UserId());
    }, 8000);
    
    setTimeout(function() {
        room.SendText("The projector continues to cycle through various lorem ipsum passages, creating a mesmerizing display of classical Latin text.", user.UserId());
    }, 9500);
    
    return true; // We handled the command
}
