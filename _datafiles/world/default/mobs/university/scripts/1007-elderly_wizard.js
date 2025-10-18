function onDeath(actor, killer) {
    if (killer && killer.isPlayer()) {
        killer.sendText("The elderly wizard shatters into a thousand magical pieces!");
        killer.sendText("As he disappears, he drops a pair of suction cup gloves.");
        
        // Give the player suction cup gloves
        var gloves = createItem(30207);
        killer.giveItem(gloves);
        
        killer.sendText("You now have suction cup gloves - perfect for climbing walls and accessing secret passages!");
    }
}

function onCombatStart(actor, target) {
    actor.sendText("Come forth if you dare! The magic of the alley is mine to command!");
    actor.castSpell("magic_missile", target);
} 