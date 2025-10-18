function onEnter(user, room) {
    if (user.UserId() > 0) {
        user.SendText("Welcome to the Aquatic & Fitness Center!");
        user.SendText("The pool area is bright and inviting, with golden light streaming through the windows.");
        user.SendText("The lifeguard nods in your direction - safety first!");
    }
}

function onUse(actor, item, target) {
    if (item && item.NameSimple() === "plastic handle" && target && target.NameSimple() === "shiny piece of metal") {
        actor.SendText("You combine the plastic handle with the shiny piece of metal.");
        actor.SendText("They fit together perfectly to form a screwdriver!");
        
        // Remove ingredients
        actor.removeItem(item);
        actor.removeItemByName("shiny piece of metal");
        
        // Create screwdriver
        var screwdriver = createItem(30211);
        actor.giveItem(screwdriver);
        
        actor.SendText("You now have a screwdriver - perfect for opening that metal grate!");
    }
}

function onLook(user, room, target) {
    if (target && target.name === "grate") {
        user.SendText("Sealed shut with screws. Who knows what's on the other side?");
        user.SendText("You'll need a screwdriver to open it.");
    }
} 