package hooks

import (
	"fmt"

	"github.com/GoMudEngine/GoMud/internal/configs"
	"github.com/GoMudEngine/GoMud/internal/events"
	"github.com/GoMudEngine/GoMud/internal/items"
	"github.com/GoMudEngine/GoMud/internal/rooms"
	"github.com/GoMudEngine/GoMud/internal/users"
)

//
// Watches the rounds go by
// Applies autohealing where appropriate
//

func AutoHeal(e events.Event) events.ListenerReturn {

	evt := e.(events.NewRound)

	// Every 3 rounds. Else, pass it along.
	if evt.RoundNumber%3 != 0 {
		return events.Continue
	}

	deathRecoveryRoomId := int(configs.GetSpecialRoomsConfig().DeathRecoveryRoom)

	onlineIds := users.GetOnlineUserIds()
	for _, userId := range onlineIds {
		user := users.GetByUserId(userId)

		// Only heal if not in combat
		if user.Character.Aggro != nil {
			continue
		}

		if user.Character.RoomId == deathRecoveryRoomId {
			continue
		}

		healthStart := user.Character.Health

		if user.Character.Health < 1 {

			if user.Character.Health <= -1 {

				user.Command(`suicide`) // suicide drops all money/items and transports to land of the dead.

			} else {
				user.Character.Health--
				user.SendText(`<ansi fg="red">you are bleeding out!</ansi>`)
				if room := rooms.LoadRoom(user.Character.RoomId); room != nil {
					room.SendText(fmt.Sprintf(`<ansi fg="username">%s</ansi> is <ansi fg="red">bleeding out</ansi>! Somebody needs to provide aid!`, user.Character.Name), user.UserId)
				}
			}

		} else {

			if user.Character.Health > 0 {
				user.Character.Heal(
					user.Character.HealthPerRound(),
					user.Character.ManaPerRound(),
				)
			}
		}

		// If it has changed, send an update
		if user.Character.Health-healthStart != 0 {

			// Trigger a redraw, but only if the users prompt has changed.
			events.AddToQueue(events.RedrawPrompt{UserId: user.UserId, OnlyIfChanged: true}, 100)

			events.AddToQueue(events.CharacterVitalsChanged{UserId: user.UserId})

		}

	}

	// Every 75 rounds, empty the magic pocket and beach bucket
	if evt.RoundNumber%75 == 0 {
		// Empty magic pocket (room 2004 - Amphitheatre)
		if magicPocketRoom := rooms.LoadRoom(2004); magicPocketRoom != nil {
			if container, exists := magicPocketRoom.Containers["magic pocket"]; exists {
				// Clear all items and gold from the magic pocket
				container.Items = []items.Item{}
				container.Gold = 0
				magicPocketRoom.Containers["magic pocket"] = container
				magicPocketRoom.SendText("The magic pocket glows briefly and empties itself, its magic spent.")
			}
		}

		// Empty beach bucket (room 2008 - Steam tunnels)
		if steamTunnelRoom := rooms.LoadRoom(2008); steamTunnelRoom != nil {
			if container, exists := steamTunnelRoom.Containers["beach bucket"]; exists {
				container.Items = []items.Item{}
				container.Gold = 0
				steamTunnelRoom.Containers["beach bucket"] = container
				steamTunnelRoom.SendText("The beach bucket glows briefly and empties itself, its magic spent.")
			}
		}
	}

	return events.Continue
}
