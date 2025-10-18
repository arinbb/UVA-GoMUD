// Enhanced Note Retrieval Area - Interactive Command Handler
const verbs = ["read", "examine", "browse", "search", "organize", "count", "study"];
const nouns = ["notes", "shelves", "storage", "reflections", "wisdom", "knowledge", "stories"];

// Generic Command Handler for interactive interactions
function onCommand(cmd, rest, user, room) {
    if (!verbs.includes(cmd)) {
        return false;
    }
    
    var matches = UtilFindMatchIn(rest, nouns);
    if (!matches.found) {
        return false;
    }

    // Handle different interaction types
    if (cmd === "read" || cmd === "examine") {
        if (matches.matched === "notes" || matches.matched === "reflections") {
            SendUserMessage(user.UserId(), "You carefully select a reflection note from the shelves.");
            SendUserMessage(user.UserId(), "The handwriting is elegant and thoughtful, filled with personal insights.");
            SendUserMessage(user.UserId(), "You read: 'The journey through the University taught me that wisdom comes not just from books, but from the people we meet and the challenges we overcome together.'");
            SendUserMessage(user.UserId(), "The note seems to glow softly as you read it, as if the writer's thoughts are still alive within these pages.");
            SendRoomMessage(room.RoomId(), user.GetCharacterName(true) + " carefully reads one of the reflection notes, the wisdom within seeming to resonate.", user.UserId());
            return true;
        } else if (matches.matched === "stories") {
            SendUserMessage(user.UserId(), "You browse through several notes, each telling a unique story of discovery and growth.");
            SendUserMessage(user.UserId(), "Some speak of overcoming fears, others of finding unexpected friendships, and many of the joy of learning.");
            SendUserMessage(user.UserId(), "Each story is a testament to the transformative power of education and experience.");
            return true;
        }
    } else if (cmd === "browse" || cmd === "search") {
        if (matches.matched === "shelves" || matches.matched === "storage") {
            SendUserMessage(user.UserId(), "You walk along the rows of shelves, your fingers trailing across the organized notes.");
            SendUserMessage(user.UserId(), "The shelves are meticulously organized by date, theme, and sometimes by the lessons learned.");
            SendUserMessage(user.UserId(), "You notice some sections are dedicated to specific challenges: 'First Steps', 'Overcoming Obstacles', 'Unexpected Discoveries'.");
            return true;
        }
    } else if (cmd === "organize" || cmd === "count") {
        if (matches.matched === "notes" || matches.matched === "knowledge") {
            SendUserMessage(user.UserId(), "You take a moment to appreciate the vast collection of wisdom stored here.");
            SendUserMessage(user.UserId(), "There must be thousands of notes, each representing a student's journey and growth.");
            SendUserMessage(user.UserId(), "The sheer volume of collective experience is humbling and inspiring.");
            return true;
        }
    } else if (cmd === "study") {
        if (matches.matched === "wisdom" || matches.matched === "knowledge") {
            SendUserMessage(user.UserId(), "You sit down and immerse yourself in the collective wisdom of this sacred space.");
            SendUserMessage(user.UserId(), "The air seems to hum with the energy of countless minds who have passed through these halls.");
            SendUserMessage(user.UserId(), "You feel a deep sense of connection to the learning community that has grown here over time.");
            SendRoomMessage(room.RoomId(), user.GetCharacterName(true) + " sits quietly, absorbing the collective wisdom that fills this space.", user.UserId());
            return true;
        }
    }
    
    return false;
}

function onEnter(user, room) {
    if (user.UserId() > 0) {
        SendUserMessage(user.UserId(), "You have entered a secure storage area for reflection notes.");
        SendUserMessage(user.UserId(), "The walls are lined with shelves containing countless notes from students who have completed their journey through the University.");
        SendUserMessage(user.UserId(), "Each note represents a unique story, a personal reflection, and a step toward wisdom.");
        SendUserMessage(user.UserId(), "");
        SendUserMessage(user.UserId(), "The air is still and quiet here, as if the very essence of learning has been preserved in this sacred space.");
        SendUserMessage(user.UserId(), "You can <ansi fg=\"command\">read</ansi>, <ansi fg=\"command\">browse</ansi>, or <ansi fg=\"command\">study</ansi> the collective wisdom stored here.");
    }
}

function onLook(user, room, target) {
    if (target && target.NameSimple() === "notes") {
        SendUserMessage(user.UserId(), "Thousands of reflection notes are carefully organized on these shelves.");
        SendUserMessage(user.UserId(), "Each note represents a unique story and a step toward wisdom.");
        SendUserMessage(user.UserId(), "Some notes seem to glow faintly, as if the thoughts within are still alive and vibrant.");
    } else if (target && target.NameSimple() === "shelves") {
        SendUserMessage(user.UserId(), "The shelves are made of sturdy wood and are filled with organized notes.");
        SendUserMessage(user.UserId(), "They seem to have been designed to preserve these reflections indefinitely.");
        SendUserMessage(user.UserId(), "Each shelf is labeled with themes and dates, making it easy to find specific types of wisdom.");
    } else if (target && target.NameSimple() === "storage area") {
        SendUserMessage(user.UserId(), "A secure, protected space for preserving student reflections.");
        SendUserMessage(user.UserId(), "The room feels sacred, as if it's not just storing paper, but the very essence of learning and growth.");
        SendUserMessage(user.UserId(), "The air is charged with the energy of countless minds who have shared their thoughts here.");
    } else if (target && target.NameSimple() === "reflections") {
        SendUserMessage(user.UserId(), "Each reflection note contains the personal thoughts and experiences of a student.");
        SendUserMessage(user.UserId(), "They range from simple observations to profound insights about life, learning, and personal growth.");
        SendUserMessage(user.UserId(), "Reading them gives you a sense of the diverse perspectives and wisdom that have been gathered here.");
    }
}

// Special function to handle when notes are added to this room
function onItemAdded(item, room) {
    if (item && item.NameSimple() === "note") {
        // When a new note is added, create a special effect
        SendRoomMessage(room.RoomId(), "A new reflection note appears on the shelves with a soft, golden glow.");
        SendRoomMessage(room.RoomId(), "The collective wisdom of this space grows stronger with each new addition.");
    }
}
