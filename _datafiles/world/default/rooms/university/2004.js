function onEnter(user, room) {
    if (user.UserId() > 0) {
        user.SendText("Good acoustics. Concrete seats.");
        user.SendText("The weeping Thespian looks forlorn, and the Prop master searches frantically through her pockets.");
    }
}

function onUse(actor, item, target) {
    if (target && target.name === "magic pocket") {
        // Check if player has all required ingredients
        var hasMask = actor.hasItem("mask");
        var hasLighter = actor.hasItem("lighter");
        var hasCandle = actor.hasItem("waxy candle");
        var hasRhinestones = actor.hasItem("rhinestones");
        
        if (hasMask && hasLighter && hasCandle && hasRhinestones) {
            user.SendText("You put the mask, lighter, candle, and rhinestones into the magic pocket.");
            user.SendText("The pocket glows with magical energy and produces a bedazzled mask!");
            
            // Remove ingredients
            actor.removeItemByName("mask");
            actor.removeItemByName("lighter");
            actor.removeItemByName("waxy candle");
            actor.removeItemByName("rhinestones");
            
            // Create bedazzled mask
            var bedazzledMask = createItem(30206);
            actor.giveItem(bedazzledMask);
            
            user.SendText("The weeping Thespian's eyes light up with joy!");
            user.SendText("You now have a bedazzled mask - your ticket to Shannon Library!");
        } else {
            user.SendText("The magic pocket needs specific ingredients: mask, lighter, candle, and rhinestones.");
        }
    }
}

function onLook(user, room, target) {
    if (target && target.name === "props table") {
        user.SendText("A long table full of props. There is a simple mask, a waxy candle, a small lighter, and a variety of glittering rhinestones.");
        user.SendText("The Prop master's magic pocket might be able to combine these into something useful.");
    }
} 