function onCommand_use(user, item, room) {
    
    SendUserMessage(user.UserId(), "The computer screen blinks and displays: 'Enter password to continue...'");
    SendUserMessage(user.UserId(), "Usage: use computer <password>");
    
    return true;
}
