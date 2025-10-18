package usercommands

import (
	"fmt"
	"time"

	"github.com/GoMudEngine/GoMud/internal/events"
	"github.com/GoMudEngine/GoMud/internal/rooms"
	"github.com/GoMudEngine/GoMud/internal/users"
)

/*
* Submit command for player feedback
* Allows players to submit notes/feedback to admin inboxes
 */
func Submit(rest string, user *users.UserRecord, room *rooms.Room, flags events.EventFlag) (bool, error) {
	if rest == "" {
		user.SendText("Submit what?")
		user.SendText("Usage: submit <your message>")
		return true, nil
	}

	// Safety check for room
	if room == nil {
		user.SendText("Error: Unable to determine your location.")
		return true, nil
	}

	// No note required - players can submit feedback directly

	// Create admin message
	adminMessage := users.Message{
		FromUserId: user.UserId,
		FromName:   user.Character.Name,
		Message:    fmt.Sprintf("Player feedback: %s\n\nSubmitted from: %s (Room #%d)", rest, room.Title, room.RoomId),
		Item:       nil, // No physical item required
		Gold:       0,
		Read:       false,
		DateSent:   time.Now(),
	}

	// Send to all admin users (both online and offline)
	adminCount := 0

	// Check online users
	for _, onlineUser := range users.GetAllActiveUsers() {
		if onlineUser.Role == users.RoleAdmin {
			onlineUser.Inbox.Add(adminMessage)
			users.SaveUser(*onlineUser)
			onlineUser.Command("inbox check")
			adminCount++
		}
	}

	// Check offline users
	users.SearchOfflineUsers(func(offlineUser *users.UserRecord) bool {
		if offlineUser.Role == users.RoleAdmin {
			offlineUser.Inbox.Add(adminMessage)
			users.SaveUser(*offlineUser)
			adminCount++
		}
		return true
	})

	// Confirm to the player
	user.SendText("")
	user.SendText(fmt.Sprintf("<ansi fg=\"alert-5\">You pass your message up and into the ether.</ansi>"))
	user.SendText("Thank you!")

	// Room message for other players
	room.SendTextCommunication(fmt.Sprintf("<ansi fg=\"username\">%s</ansi> submits feedback to the submission system.", user.Character.Name), user.UserId)

	return true, nil
}
