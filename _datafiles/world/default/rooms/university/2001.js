function onEnter(user, room) {
    if (user.UserId() > 0) {
        user.SendText("You find yourself on the University Lawn - the central hub of your adventure!");
        user.SendText("Look around to find items that might help you explore different areas.");
        user.SendText("Each direction leads to a different part of the University, but you'll need the right keys to unlock them.");
    }
}

function onLook(user, room, target) {
    if (target && target.name === "statue of Homer") {
        user.SendText("The statue of Homer stands proudly, with a flyer taped to its base.");
        user.SendText("The flyer advertises a production of Shakespeare on the Lawn.");
    }
    
    if (target && target.name === "rotunda") {
        user.SendText("The grand Rotunda stands before you with classical architecture.");
        user.SendText("You notice a pair of goggles sitting on the marble steps.");
    }
}

function onGet(user, room, item) {
    if (item && item.name === "coffee cup") {
        user.SendText("You pick up the warm coffee cup. It might be useful for getting into the library.");
    }
    
    if (item && item.name === "goggles") {
        user.SendText("You grab the swimming goggles. They look perfect for underwater exploration.");
    }
    
    if (item && item.name === "flyer") {
        user.SendText("You take the flyer from the statue. It's your ticket to the Amphitheatre!");
    }
    
    if (item && item.name === "magical broomstick") {
        user.SendText("You grab the floating broomstick. It feels magical and might take you places!");
    }
} 