// Invoked when the buff is first applied to the player.
function onStart(actor, triggersLeft) {
    SendUserMessage(actor.UserId(),     'Your vision explodes with vibrant, shifting rainbow colors! Everything around you takes on a psychedelic, hyper-colored appearance.');
    SendRoomMessage(actor.GetRoomId(),  actor.GetCharacterName(true) + ' begins to see the world through a rainbow lens, their eyes sparkling with colorful wonder.', actor.UserId());
}

// Invoked when the buff has run its course.
function onEnd(actor, triggersLeft) {
    SendUserMessage(actor.UserId(),     'The rainbow colors fade from your vision, returning the world to its normal appearance.');
    SendRoomMessage(actor.GetRoomId(),  'The rainbow sparkle fades from ' + actor.GetCharacterName(true) + '\'s eyes as their vision returns to normal.', actor.UserId());
}
