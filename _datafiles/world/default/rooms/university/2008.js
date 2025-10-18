function onEnter(user, room) {
    if (user.UserId() > 0) {
        user.SendText("You enter the steam tunnels - hot, humid, and full of adventure!");
        user.SendText("The rhythmic vibration of the pipes creates an almost musical atmosphere.");
        user.SendText("A giant gecko on a skateboard approaches, ready to share some wisdom.");
    }
}

// Beach bucket mechanism is now handled by Go code in the put command
// This script just handles room entrance messages

function onEnter(user, room) {
    if (user.UserId() > 0) {
        user.SendText("You enter the steam tunnels - hot, humid, and full of adventure!");
        user.SendText("The rhythmic vibration of the pipes creates an almost musical atmosphere.");
        user.SendText("A giant gecko on a skateboard approaches, ready to share some wisdom.");
    }
}
