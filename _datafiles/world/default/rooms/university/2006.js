function onEnter(user, room) {
    if (user.UserId() > 0) {
        user.SendText("Relax and stay awhile. Smell the roses.");
        user.SendText("A projector screen stands ready, waiting for something to play.");
    }
}

function onCommand(cmd, rest, user, room) {
    if (cmd === "use" && rest === "projector") {
        playTheShow(user);
        return true;
    }
    
    return false;
}

function playTheShow(user) {
    user.SendText("You push the play button on the projector.");
    user.SendText("The screen flickers to life with an old film...");
    user.SendText("");
    user.SendText("Title: The Wizard, the Troll, and the Pool of Portals");
    user.SendText("");
    user.SendText("(Scene opens: The pool hums. Mist curls at its edges. The wizard stands at the brink, gripping his staff. His expression is unreadable—half longing, half regret. He loves water. He can't swim. That irony presses on him like a weight.)");
    user.SendText("");
    user.SendText("WIZARD (softly, to himself) Ah, water. You glisten, you call, but you never let me near.");
    user.SendText("");
    user.SendText("(Pause—he watches the surface, waiting, as if it might finally reveal some hidden truth. It never does.)");
    user.SendText("");
    user.SendText("(From the shadows—Pippi Longstocking, braids swinging, pouch clinking. She's seen this ritual a dozen times.)");
    user.SendText("");
    user.SendText("PIPPI LONGSTOCKING (leans against a pillar, arms crossed) You stare at that pool like it's about to confess something. It won't. It's just water, wizard.");
    user.SendText("");
    user.SendText("(The wizard exhales sharply, turning toward her. The frustration is there, barely concealed.)");
    user.SendText("");
    user.SendText("WIZARD (low, measured) Water holds more wisdom than gold, Pippi.");
    user.SendText("");
    user.SendText("(She grins, shaking her pouch so the coins clatter together—sharp, bright, obvious.)");
    user.SendText("");
    user.SendText("PIPPI LONGSTOCKING (mocking tone) Gold doesn't pretend to be wise. Gold is gold. That's enough.");
    user.SendText("");
    user.SendText("(A pause—should he argue? No, he lets it drop. Instead, he gestures toward the metal grate—the glowing one. It hums softly, pulsing as if breathing.)");
    user.SendText("");
    user.SendText("WIZARD (fingertips brushing the grate) This leads to other worlds. You know that.");
    user.SendText("");
    user.SendText("PIPPI LONGSTOCKING (rolling a gold coin between her fingers) One of them is made of gold. I aim to find it.");
    user.SendText("");
    user.SendText("(A flicker in the water—movement. The wizard stiffens. He notices it first, and that's important. Something's different tonight.)");
    user.SendText("");
    user.SendText("WIZARD (a step back, voice lowering) Something's coming.");
    user.SendText("");
    user.SendText("(A fin slices the surface. Then another. Then a dozen. They circle beneath the grate.)");
    user.SendText("");
    user.SendText("PIPPI LONGSTOCKING (jaw tightening, coin slipping into her palm) That… is a lot of fins.");
    user.SendText("");
    user.SendText("(Silence. Then—words. Low. Rolling. Like distant thunder.)");
    user.SendText("");
    user.SendText("SHARK LEADER (smooth, deliberate) Guardians of the pool. We see you watching. We hear you whispering.");
    user.SendText("");
    user.SendText("(Pippi's eyes snap wide. She steps back so fast she nearly trips over her own feet.)");
    user.SendText("");
    user.SendText("PIPPI LONGSTOCKING (high-pitched, pointing aggressively) Sharks. Talking. Great. Fantastic. This is NORMAL.");
    user.SendText("");
    user.SendText("(The wizard's breath catches—half fear, half fascination. He's heard whispers of this happening before, but never seen it himself.)");
    user.SendText("");
    user.SendText("WIZARD (carefully, slowly) You can speak?");
    user.SendText("");
    user.SendText("SHARK LEADER (drifting closer, eyes gleaming) We listen. We know. You throw gold. You open portals. Do you understand what you invite?");
    user.SendText("");
    user.SendText("(The pool darkens. The glow dims. Energy crackles in the air—an omen. Pippi grips her pouch, tighter now, unsure.)");
    user.SendText("");
    user.SendText("SHARKS (in unison—layered voices, ancient and knowing) The ones beyond the tides. The ones who hunger. The ones who wait.");
    user.SendText("");
    user.SendText("(AND THEN—the alley. It shouldn't be there. Not like this. But it is.)");
    user.SendText("");
    user.SendText("MYSTERIOUS VOICE (soft, urgent, crawling through the air) You don't have much time. They are coming.");
    user.SendText("");
    user.SendText("(A shadow moves. A figure steps forward. Torn robe. Tired eyes. But his right hand… moves independently.)");
    user.SendText("");
    user.SendText("MYSTERIOUS WIZARD (weary, grimacing) You meddle with forces beyond this realm. I know because I did the same… and paid the price.");
    user.SendText("");
    user.SendText("(His hand turns on its own, fingers twitching.)");
    user.SendText("");
    user.SendText("HAND (THE ELF) (exasperated) He doesn't listen to me. I told him to leave the portals alone, but wizards never listen.");
    user.SendText("");
    user.SendText("(Silence. Pippi stares. Blinks. Stares again.)");
    user.SendText("");
    user.SendText("PIPPI LONGSTOCKING (slowly, intensely) His hand talks. His hand talks. Nope. No. I—I need like five minutes to process this.");
    user.SendText("");
    user.SendText("(The wizard's grip tightens on his staff—he's unsettled too, just better at hiding it.)");
    user.SendText("");
    user.SendText("WIZARD (to the mysterious wizard) If you know how to fix this, tell us.");
    user.SendText("");
    user.SendText("(A pause—too long. The tired wizard studies them both before speaking.)");
    user.SendText("");
    user.SendText("MYSTERIOUS WIZARD (grim) The answer lies in the deepest portal. But only if you're willing to go where even sharks fear to tread.");
    user.SendText("");
    user.SendText("(And the elf-hand? It clenches, voice lowering.)");
    user.SendText("");
    user.SendText("HAND (THE ELF) (soft, warning) And trust me—you won't like what's waiting.");
    user.SendText("");
    user.SendText("The film ends with a mysterious message about portals and hidden dangers...");
}

function onLook(user, room, target) {
    if (target && target.name === "projector") {
        user.SendText("It's got a big button that says 'Push. Play.' Maybe push it?");
        user.SendText("The projector seems to be waiting for someone to start the show.");
    }
} 