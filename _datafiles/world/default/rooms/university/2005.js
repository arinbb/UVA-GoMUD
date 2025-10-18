function onEnter(user, room) {
    if (user.UserId() > 0) {
        user.SendText("You enter a dimly lit alley with an eerie atmosphere.");
        user.SendText("The scent of magic hangs thick in the air, or maybe it's just the dumpster.");
        user.SendText("A flickering streetlamp casts strange shadows on the brick walls.");
    }
}

function onLook(user, room, target) {
    if (target && target.name === "streetlamp") {
        user.SendText("The flickering streetlamp casts eerie shadows across the alley walls.");
        user.SendText("Someone should really fix that lightbulb...");
    }
    
    if (target && target.name === "magic") {
        user.SendText("The air is thick with magical energy. You can almost taste the power.");
    }
}

function onCombatStart(actor, target) {
    if (target && target.name === "elderly wizard") {
        user.SendText("The elderly wizard's eyes glow with malevolent energy!");
        user.SendText("He begins casting spells and moving in strange, disjointed patterns.");
    }
} 