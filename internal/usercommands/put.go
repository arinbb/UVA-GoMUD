package usercommands

import (
	"fmt"
	"strconv"
	"strings"

	"github.com/GoMudEngine/GoMud/internal/configs"
	"github.com/GoMudEngine/GoMud/internal/events"
	"github.com/GoMudEngine/GoMud/internal/items"
	"github.com/GoMudEngine/GoMud/internal/rooms"
	"github.com/GoMudEngine/GoMud/internal/users"
	"github.com/GoMudEngine/GoMud/internal/util"
)

func Put(rest string, user *users.UserRecord, room *rooms.Room, flags events.EventFlag) (bool, error) {

	args := util.SplitButRespectQuotes(strings.ToLower(rest))

	if len(args) < 2 {
		user.SendText("Place what where?")
		return true, nil
	}

	containerName := ``
	nameSearch := ``
	for i := len(args) - 1; i >= 1; i-- {
		if len(nameSearch) > 0 {
			nameSearch = ` ` + nameSearch
		}
		nameSearch = args[i] + nameSearch

		containerName = room.FindContainerByName(nameSearch)
		if containerName != `` {
			args = args[:i]
			break
		}
	}

	if containerName == `` {
		user.SendText(`No container found by that name`)
		return true, nil
	}

	container := room.Containers[containerName]

	if container.Lock.IsLocked() {
		user.SendText(``)
		user.SendText(fmt.Sprintf(`The <ansi fg="container">%s</ansi> is locked.`, containerName))
		user.SendText(``)
		return true, nil
	}

	if len(args) < 1 {
		user.SendText("Place what where?")
		return true, nil
	}

	var item items.Item
	var itemFound bool
	goldAmt := 0

	if len(args) >= 2 && args[1] == `gold` {

		g, _ := strconv.ParseInt(args[0], 10, 32)
		goldAmt = int(g)
		if goldAmt < 0 {
			goldAmt = -1 * goldAmt
		}

	} else {

		item, itemFound = user.Character.FindInBackpack(strings.Join(args, ` `))
		if !itemFound && len(args) > 1 {
			item, itemFound = user.Character.FindInBackpack(args[0])
		}

	}

	if !itemFound && goldAmt == 0 {
		user.SendText(`You don't seem to be carrying that.`)
		return true, nil
	}

	if goldAmt > user.Character.Gold {
		user.SendText(`You don't have that much gold.`)
		return true, nil
	}

	if goldAmt > 0 {
		user.Character.Gold -= goldAmt

		events.AddToQueue(events.EquipmentChange{
			UserId:     user.UserId,
			GoldChange: goldAmt,
		})

		container.Gold += goldAmt
		user.SendText(fmt.Sprintf(`You place <ansi fg="gold">%d gold</ansi> into the <ansi fg="container">%s</ansi>`, goldAmt, containerName))
		room.SendText(fmt.Sprintf(`<ansi fg="username">%s</ansi> places some <ansi fg="gold">gold</ansi> into the <ansi fg="container">%s</ansi>`, user.Character.Name, containerName), user.UserId)
	}

	if itemFound {

		container.AddItem(item)
		user.Character.RemoveItem(item)

		events.AddToQueue(events.ItemOwnership{
			UserId: user.UserId,
			Item:   item,
			Gained: false,
		})

		user.SendText(fmt.Sprintf(`You place your <ansi fg="itemname">%s</ansi> into the <ansi fg="container">%s</ansi>`, item.DisplayName(), containerName))
		room.SendText(fmt.Sprintf(`<ansi fg="username">%s</ansi> places their <ansi fg="itemname">%s</ansi> into the <ansi fg="container">%s</ansi>`, user.Character.Name, item.DisplayName(), containerName), user.UserId)

		// Enforce container size limits

		if len(container.Items) > int(configs.GetGamePlayConfig().ContainerSizeMax) {

			randItemToRemove := util.Rand(len(container.Items))
			oopsItem := container.Items[randItemToRemove]

			// get all items that spawn in chests
			for _, spn := range room.SpawnInfo {
				if spn.Container == containerName && oopsItem.ItemId == spn.ItemId {
					// Don't let this one pop out
					oopsItem = item
					break
				}
			}

			container.RemoveItem(oopsItem)
			room.SendText(fmt.Sprintf(`The <ansi fg="container">%s</ansi> is too full and a <ansi fg="itemname">%s</ansi> falls out and onto the floor.`, containerName, oopsItem.DisplayName()))
			room.AddItem(oopsItem, false)
		}
	}

	room.Containers[containerName] = container

	// Special check for beach bucket mechanism in Steam Tunnels
	if room.RoomId == 2008 && containerName == "beach bucket" {
		checkBeachBucketMechanism(room)
	}

	return true, nil
}

// Special function to check the beach bucket mechanism in the Steam Tunnels
func checkBeachBucketMechanism(room *rooms.Room) {
	// Debug logging
	fmt.Printf("DEBUG: checkBeachBucketMechanism called for room %d\n", room.RoomId)

	// Check if the puzzle has already been completed
	if room.GetTempData("north_door_unlocked") != nil {
		fmt.Printf("DEBUG: Puzzle already completed, returning\n")
		return
	}

	// Check the beach bucket container
	if bucket, exists := room.Containers["beach bucket"]; exists {
		fmt.Printf("DEBUG: Beach bucket found with %d items\n", len(bucket.Items))

		// Track which of the accepted items are in the bucket
		acceptedItems := make(map[string]bool)

		// Check items in the bucket
		for _, item := range bucket.Items {
			itemName := strings.ToLower(item.NameSimple())
			fmt.Printf("DEBUG: Item in bucket: '%s' (ID: %d)\n", itemName, item.ItemId)

			// Check if this is one of our accepted items
			switch itemName {
			case "pineapple", "pickaxe", "tee", "chicken", "trumpet":
				acceptedItems[itemName] = true
				fmt.Printf("DEBUG: Accepted item found: %s\n", itemName)
			}
		}

		fmt.Printf("DEBUG: Total accepted items: %d\n", len(acceptedItems))

		// If we have at least 2 different accepted items, give the key item to the puzzle solver
		if len(acceptedItems) >= 2 {
			fmt.Printf("DEBUG: Triggering beach bucket mechanism - giving pencil and paper key to puzzle solver\n")

			// DON'T unlock the door globally - let the key system handle it
			// The door should remain locked, and only players with the key can pass

			// Mark as completed to prevent re-triggering
			room.SetTempData("north_door_unlocked", true)

			// Clear the bucket since the mechanism is spent
			bucket.Items = []items.Item{}
			room.Containers["beach bucket"] = bucket

			// Create and give the pencil and paper key item to the player
			pencilAndPaper := items.New(30208) // pencil and paper key item
			fmt.Printf("DEBUG: Created pencil and paper item with ID: %d\n", pencilAndPaper.ItemId)

			// Find the player who triggered this (we'll give it to the first player in the room)
			// This is a limitation of the current system - ideally we'd track who put the items
			playerIds := room.GetPlayers()
			fmt.Printf("DEBUG: Found %d players in room\n", len(playerIds))

			for _, userId := range playerIds {
				if user := users.GetByUserId(userId); user != nil {
					fmt.Printf("DEBUG: Giving pencil and paper to user %d (%s)\n", userId, user.Character.Name)
					user.Character.StoreItem(pencilAndPaper)
					user.SendText("The beach bucket glows and produces a <ansi fg=\"itemname\">pencil and paper</ansi> key item!")
					user.SendText("You feel the magic of the steam tunnels has granted you access to the northern passage.")
					break // Give to first player found
				}
			}

			// Announce the completion
			room.SendText("A mystical energy fills the steam tunnels as the beach bucket completes its ancient ritual!")
			room.SendText("The beach bucket glows briefly and then empties itself, its magic spent.")
			room.PlaySound("change", "other")
		}
	}
}
