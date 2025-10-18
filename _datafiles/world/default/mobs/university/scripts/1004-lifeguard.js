// Lifeguard Quest Script
// Gives plastic handle when asked for help

// Keywords that trigger the help response
const helpKeywords = ["help", "assist", "aid", "support", "need", "want"];

// Quest tracking IDs
const QUEST_HELP_GIVEN = "lifeguard-help-given";

//
// The onAsk() function handles when players invoke the `ask` command
//
function onAsk(mob, room, eventDetails) {

    //
    // Get the user, and if the user is invalid, skip the script (something is wrong)
    //
    if ((user = GetUser(eventDetails.sourceId)) == null) {
        return false;
    }

    //
    // Check if they've already received help from the lifeguard
    //
    if (user.HasQuest(QUEST_HELP_GIVEN)) {
        mob.Command("say I already helped you with that plastic handle. Good luck with your project!");
        return true;
    }

    // Mark that they've received help
    user.GiveQuest(QUEST_HELP_GIVEN);
    
    // Roleplay the interaction
    mob.Command("emote looks up from applying sunscreen.");
    mob.Command("say Oh, you have a question? Well, I do have this plastic handle that might be useful.");
    mob.Command("say I found it near the pool equipment. Maybe you can use it for something?");
    mob.Command("emote hands you the plastic handle.");
    
    // Give them the plastic handle using the give command
    mob.Command("give plastic handle " + user.ShorthandId());
    
    // Send message to the room
    room.SendText("<ansi fg=\"mobname\">" + mob.Character.Name + "</ansi> hands <ansi fg=\"username\">" + user.Character.Name + "</ansi> a plastic handle.");
    
    return true;
}

//
// The onGive() function handles when players give items to the lifeguard
//
function onGive(mob, room, eventDetails) {

    //
    // Get the user, and if the user is invalid, skip the script (something is wrong)
    //
    if ((user = GetUser(eventDetails.sourceId)) == null) {
        return false;
    }

    //
    // Did they give an item?
    //
    if (eventDetails.item && eventDetails.item.ItemId) {
        
        // If they give the plastic handle back, accept it
        if (eventDetails.item.ItemId == 30209) {
            mob.Command("emote looks confused.");
            mob.Command("say Oh, you don't need the handle anymore? I'll hold onto it for someone else who might need it.");
            return true;
        }
        
        // For other items, be polite but decline
        mob.Command("emote shakes their head politely.");
        mob.Command("say That's very kind of you, but I don't really need that. I'm just here to help with pool safety.");
        return true;
    }

    //
    // Did they give gold?
    //
    if (eventDetails.gold && eventDetails.gold > 0) {
        mob.Command("emote waves their hands.");
        mob.Command("say Oh no, I can't accept payment! I'm just doing my job as a lifeguard.");
        return true;
    }

    return false;
}

//
// The onEnter() function handles when players enter the room
//
function onEnter(user, room) {
    // If this is the first time they've seen the lifeguard, give a hint
    if (!user.HasQuest(QUEST_HELP_GIVEN)) {
        mob.Command("say Welcome to the pool! If you need any help, just ask me.");
    }
}

//
// Handle conversation responses
//
function onConversation(mob, room, eventDetails) {
    if (eventDetails.conversationLine === 6) { // "How do I use these items?"
        mob.Command("say You might need to combine them! Try using the combine command with the handle and metal piece.");
        mob.Command("say The combine command lets you put two items together to create something new.");
        return true;
    }
    return false;
}
