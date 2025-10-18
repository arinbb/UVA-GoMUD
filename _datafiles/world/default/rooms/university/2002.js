function onEnter(user, room) {
    if (user.UserId() > 0) {
        user.SendText("You're in Shannon Library - a quiet place for study and research.");
        user.SendText("The electromagnetic book detectors hum softly as you pass through.");
        user.SendText("Look around for books and items that might help your journey.");
    }
}

function onUse(actor, item, target) {
    if (item && item.name === "book of secret passwords" && target && target.name === "computer") {
        actor.SendText("You use the book of secret passwords on the computer.");
        actor.SendText("The password 'Mario Kart' works! The computer prints out a piece of paper.");
        
        // Create the piece of paper
        var paper = createItem(30205);
        actor.giveItem(paper);
        
        // Remove the book from inventory
        actor.removeItem(item);
        
        actor.SendText("You now have a piece of paper - your ticket to the underground!");
    }
}

function onLook(actor, room, target) {
    if (target && target.name === "computer") {
        actor.SendText("A running computer that you are free to USE, logged on and open to the page you need.");
        actor.SendText("Type <ansi fg=\"command\">use computer &lt;password&gt;</ansi> to access it.");
        actor.SendText("Maybe you need to find the right book to unlock it?");
    } else if (target && target.name === "book of secret passwords") {
        actor.SendText("This book contains various passwords and access codes.");
        actor.SendText("You notice one entry that says 'Computer Access: Mario Kart'");
        actor.SendText("This might be useful for accessing the computer in the library.");
    } else if (target && target.name === "electromagnetic book detectors") {
        actor.SendText("These bouncers make sure no books walk out unattended.");
        actor.SendText("Nothing to see here. Just invisible radio waves or whatever.");
    }
} 