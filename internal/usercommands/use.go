package usercommands

import (
	"fmt"
	"strings"

	"github.com/GoMudEngine/GoMud/internal/buffs"
	"github.com/GoMudEngine/GoMud/internal/events"
	"github.com/GoMudEngine/GoMud/internal/items"
	"github.com/GoMudEngine/GoMud/internal/mudlog"
	"github.com/GoMudEngine/GoMud/internal/rooms"
	"github.com/GoMudEngine/GoMud/internal/scripting"
	"github.com/GoMudEngine/GoMud/internal/users"
)

func Use(rest string, user *users.UserRecord, room *rooms.Room, flags events.EventFlag) (bool, error) {

	// Check if this is a two-item combination attempt
	parts := strings.Fields(rest)

	// Support both "USE METAL HANDLE" and "USE METAL WITH HANDLE" syntaxes
	var item1Name, item2Name string
	var isWithSyntax bool

	if len(parts) >= 2 {
		// Check for "WITH" syntax first
		if len(parts) >= 3 && strings.EqualFold(parts[1], "with") {
			// Format: "USE METAL WITH HANDLE"
			item1Name = parts[0]
			item2Name = parts[2]
			isWithSyntax = true
		} else {
			// Format: "USE METAL HANDLE"
			item1Name = parts[0]
			item2Name = parts[1]
			isWithSyntax = false
		}

		// Check if the first word is a room noun before trying item combination
		if foundNoun, _ := room.FindNoun(item1Name); foundNoun != "" {
			// This is a room noun, not an item combination
			// Let it fall through to the room noun handling below
		} else {
			// Try to handle as item combination
			item1, found1 := user.Character.FindInBackpack(item1Name)
			if found1 {
				// Find the second item in the player's inventory
				item2, found2 := user.Character.FindInBackpack(item2Name)
				if found2 {
					// Check if these items can be combined by looking for a recipe
					resultItemId := GetCombineRecipe(item1.ItemId, item2.ItemId)

					if resultItemId != 0 {
						// Remove both items from inventory
						user.Character.RemoveItem(item1)
						user.Character.RemoveItem(item2)

						// Create the new combined item
						newItem := items.New(resultItemId)
						user.Character.StoreItem(newItem)

						// Play a sound effect
						room.PlaySound("change", "other")

						// Send messages to the player and room
						user.SendText("")
						user.SendText(fmt.Sprintf(`You successfully combine the <ansi fg="itemname">%s</ansi> and <ansi fg="itemname">%s</ansi> to create a <ansi fg="itemname">%s</ansi>!`,
							item1.DisplayName(), item2.DisplayName(), newItem.DisplayName()))
						user.SendText("")

						room.SendText(fmt.Sprintf(`<ansi fg="username">%s</ansi> combines two items together, creating something new.`, user.Character.Name))

						// Trigger item ownership event for the new item
						events.AddToQueue(events.ItemOwnership{
							UserId: user.UserId,
							Item:   newItem,
							Gained: true,
						})

						return true, nil
					} else {
						// Items can't be combined
						if isWithSyntax {
							user.SendText(fmt.Sprintf(`You can't combine the <ansi fg="itemname">%s</ansi> with the <ansi fg="itemname">%s</ansi>.`, item1.DisplayName(), item2.DisplayName()))
						} else {
							user.SendText(fmt.Sprintf(`You can't combine the <ansi fg="itemname">%s</ansi> and <ansi fg="itemname">%s</ansi>.`, item1.DisplayName(), item2.DisplayName()))
						}
						return true, nil
					}
				} else {
					// Second item not found
					user.SendText(fmt.Sprintf(`You don't have a "%s" to combine.`, item2Name))
					return true, nil
				}
			} else {
				// First item not found
				user.SendText(fmt.Sprintf(`You don't have a "%s" to combine.`, item1Name))
				return true, nil
			}
		}
	}

	containerName := room.FindContainerByName(rest)
	if containerName != `` {

		container := room.Containers[containerName]

		if len(container.Recipes) > 0 {

			if container.Lock.IsLocked() {
				user.SendText(``)
				user.SendText(fmt.Sprintf(`The <ansi fg="container">%s</ansi> is locked.`, containerName))
				user.SendText(``)
				return true, nil
			}

			recipeReadyItemId := container.RecipeReady()

			if recipeReadyItemId == 0 {
				user.SendText("")
				user.SendText(fmt.Sprintf(`The <ansi fg="container">%s</ansi> seems to be missing something.`, containerName))
				user.SendText("")
				return true, nil
			}

			for _, removeItem := range container.Recipes[recipeReadyItemId] {
				if matchItem, found := container.FindItemById(removeItem); found {
					container.RemoveItem(matchItem)
				}
			}

			newItem := items.New(recipeReadyItemId)

			container.AddItem(newItem)
			room.Containers[containerName] = container

			room.PlaySound(`change`, `other`)

			user.SendText(``)
			user.SendText(fmt.Sprintf(`The <ansi fg="container">%s</ansi> produces a <ansi fg="itemname">%s</ansi>!`, containerName, newItem.DisplayName()))
			user.SendText(``)

			room.SendText(fmt.Sprintf(`<ansi fg="username">%s</ansi> does something with the <ansi fg="container">%s</ansi>.`, user.Character.Name, containerName), user.UserId)

			return true, nil

		}

	}

	// Check whether the user has an item in their inventory that matches
	matchItem, found := user.Character.FindInBackpack(rest)

	if !found {
		// Check if the item is in the room - first try to find just the base item name
		fields := strings.Fields(rest)
		if len(fields) == 0 {
			user.SendText("Use what? Please specify an item to use.")
			return true, nil
		}

		baseItemName := fields[0] // Get the first word
		matchItem, found = room.FindOnFloor(baseItemName, false)

		if !found {
			user.SendText(fmt.Sprintf(`You don't see a "%s" here to use.`, baseItemName))
			return true, nil
		}

		// Item is in the room, try to use it via scripting
		user.Character.CancelBuffsWithFlag(buffs.Hidden)

		// Special handling for computer
		if matchItem.GetSpec().NameSimple == "computer" {
			// Check if there are additional arguments for the password
			if rest == "computer" {
				user.SendText("The computer screen blinks and displays: 'Enter password to continue...'")
				user.SendText("Usage: use computer <password>")
				return true, nil
			}

			// Extract password from the command
			password := strings.TrimSpace(strings.TrimPrefix(rest, "computer "))

			if password == "Mario Kart" {
				user.SendText("Access granted! The computer screen displays a success message.")
				room.SendText(fmt.Sprintf(`<ansi fg="username">%s</ansi> successfully logs into the computer.`, user.Character.Name))

				// Computer starts printing
				room.SendText("The computer whirs to life and begins printing something...")

				// Create and drop the ticket
				ticket := items.New(30205)  // piece of paper
				room.AddItem(ticket, false) // false = not stashed

				// Announce the ticket appears
				room.SendText("A piece of paper slides out of the printer and lands on the desk.")

			} else {
				user.SendText(fmt.Sprintf("Access denied. The password '%s' is incorrect.", password))
				room.SendText(fmt.Sprintf(`<ansi fg="username">%s</ansi> tries to log into the computer but fails.`, user.Character.Name))
			}
			return true, nil
		}

		// Try to handle the use command via item scripting
		if handled, err := scripting.TryItemCommand("use", matchItem, user.UserId); err != nil {
			mudlog.Error("use-command", "error", err.Error())
			user.SendText("Something went wrong while trying to use the item.")
			return true, nil
		} else if handled {
			// Script handled the command
			return true, nil
		}

		// If script didn't handle it, fall back to default behavior
		user.SendText(fmt.Sprintf(`You use the <ansi fg="itemname">%s</ansi>.`, matchItem.DisplayName()))
		room.SendText(fmt.Sprintf(`<ansi fg="username">%s</ansi> uses the <ansi fg="itemname">%s</ansi>.`, user.Character.Name, matchItem.DisplayName()), user.UserId)

	} else {
		// Item is in user's inventory
		itemSpec := matchItem.GetSpec()

		if itemSpec.Subtype != items.Usable {
			user.SendText(
				fmt.Sprintf(`You can't use <ansi fg="itemname">%s</ansi>.`, matchItem.DisplayName()))
			return true, nil
		}

		user.Character.CancelBuffsWithFlag(buffs.Hidden)

		user.SendText(fmt.Sprintf(`You use the <ansi fg="itemname">%s</ansi>.`, matchItem.DisplayName()))
		room.SendText(fmt.Sprintf(`<ansi fg="username">%s</ansi> uses their <ansi fg="itemname">%s</ansi>.`, user.Character.Name, matchItem.DisplayName()), user.UserId)

		// If no more uses, will be lost, so trigger event
		if usesLeft := user.Character.UseItem(matchItem); usesLeft < 1 {

			events.AddToQueue(events.ItemOwnership{
				UserId: user.UserId,
				Item:   matchItem,
				Gained: false,
			})

		}

		for _, buffId := range itemSpec.BuffIds {
			user.AddBuff(buffId, `item`)
		}
	}

	return true, nil
}
