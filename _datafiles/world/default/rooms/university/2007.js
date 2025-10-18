function onEnter(user, room) {
    if (user.UserId() > 0) {
        user.SendText("You enter Dark Alley II - evidence of a fierce magical battle surrounds you.");
        user.SendText("Shattered bricks and scorched dumpsters tell the story of what happened here.");
        user.SendText("An injured wizard lies on the ground, groaning in pain.");
    }
}

function onLook(user, room, target) {
    if (target && target.name === "injured wizard") {
        user.SendText("The injured wizard looks miserable and groggy.");
        user.SendText("He keeps complaining about the cold ground and his injuries.");
    }
    
    if (target && target.name === "lightbulb") {
        user.SendText("The lightbulb has fresh fingerprints on it, recently replaced.");
        user.SendText("It's providing much better lighting than the flickering one in the other alley.");
    }
    
    if (target && target.name === "magic goo") {
        user.SendText("The magic goo oozes from a broken magic eight ball.");
        user.SendText("It looks dangerous and probably shouldn't be touched.");
    }
}

function onUse(actor, item, target) {
    if (item && item.name === "lightbulb" && target && target.name === "injured wizard") {
        user.SendText("You offer the lightbulb to the injured wizard.");
        user.SendText("He looks at it with confusion and says, 'Uggh, what am I supposed to do with that?'");
        user.SendText("The wizard seems too injured to appreciate your help.");
    }
} 