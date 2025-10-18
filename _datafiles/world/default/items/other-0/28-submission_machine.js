// Submission Machine Script - Admin Inbox Integration
function onCommand_use(user, item, room) {
    // Check if user has a note in their inventory
    const backpackItems = user.GetBackpackItems();
    let noteItem = null;
    
    // Find the note item
    for (let i = 0; i < backpackItems.length; i++) {
        if (backpackItems[i].NameSimple() === "note") {
            noteItem = backpackItems[i];
            break;
        }
    }
    
    if (!noteItem) {
        SendUserMessage(user.UserId(), "The submission machine hums softly but doesn't respond. You need a note to submit.");
        return true;
    }

    // Remove the note from user's inventory
    user.TakeItem(noteItem);

    // Loud emote for the machine ingesting the note
    SendRoomMessage(room.RoomId(), "The submission machine suddenly springs to life with a loud WHIRR and CLANK!");
    SendRoomMessage(room.RoomId(), "A bright blue light pulses from the machine's slot as it processes the note.");
    SendRoomMessage(room.RoomId(), "With a satisfying *CLUNK*, the machine ingests the note and displays: 'SUBMISSION PROCESSED'");

    // Send a broadcast message to notify online admins
    const broadcastMsg = `[ADMIN ALERT] Player feedback submitted via submission machine in ${room.Title} (Room #${room.RoomId}).`;
    SendBroadcast(broadcastMsg);
    
    // Also send a message to the submission room to confirm
    SendRoomMessage(room.RoomId(), "The machine displays: 'Note forwarded to administration. Thank you for your feedback!'");
    
    return true;
}
