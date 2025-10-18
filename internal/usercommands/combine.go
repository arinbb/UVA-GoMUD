package usercommands

import (
	"fmt"
	"strings"

	"github.com/GoMudEngine/GoMud/internal/events"
	"github.com/GoMudEngine/GoMud/internal/items"
	"github.com/GoMudEngine/GoMud/internal/rooms"
	"github.com/GoMudEngine/GoMud/internal/users"
)

// Combine allows players to combine two items from their inventory to create a new item
// Usage: combine [item1] [item2]
func Combine(rest string, user *users.UserRecord, room *rooms.Room, flags events.EventFlag) (bool, error) {

	if rest == "" {
		user.SendText("Usage: combine [item1] [item2]")
		user.SendText("This command allows you to combine two items to create a new one.")
		return true, nil
	}

	// Split the rest into two item names
	parts := strings.Fields(rest)
	if len(parts) < 2 {
		user.SendText("You need to specify two items to combine.")
		user.SendText("Usage: combine [item1] [item2]")
		return true, nil
	}

	item1Name := parts[0]
	item2Name := parts[1]

	// Find the first item in the player's inventory
	item1, found1 := user.Character.FindInBackpack(item1Name)
	if !found1 {
		user.SendText(fmt.Sprintf(`You don't have a "%s" to combine.`, item1Name))
		return true, nil
	}

	// Find the second item in the player's inventory
	item2, found2 := user.Character.FindInBackpack(item2Name)
	if !found2 {
		user.SendText(fmt.Sprintf(`You don't have a "%s" to combine.`, item2Name))
		return true, nil
	}

	// Check if the items are the same item (can't combine with itself)
	if item1.UUID == item2.UUID {
		user.SendText("You can't combine an item with itself.")
		return true, nil
	}

	// Check if these items can be combined by looking for a recipe
	// Get the recipe result from the recipe system
	resultItemId := GetCombineRecipe(item1.ItemId, item2.ItemId)

	if resultItemId == 0 {
		user.SendText(fmt.Sprintf(`You can't combine the <ansi fg="itemname">%s</ansi> with the <ansi fg="itemname">%s</ansi>.`, item1.DisplayName(), item2.DisplayName()))
		return true, nil
	}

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
}

// GetCombineRecipe returns the item ID that should be created when combining two items
// This function defines all the possible combinations in the game
func GetCombineRecipe(item1Id, item2Id int) int {

	// Create a map of valid combinations
	// Key format: "item1Id+item2Id" or "item2Id+item1Id" (order doesn't matter)
	// Value: the resulting item ID

	combinations := map[string]int{
		// University zone combinations
		"30001+30002": 30006, // coffee cup + goggles = bedazzled mask
		"30002+30001": 30006, // goggles + coffee cup = bedazzled mask (order doesn't matter)

		// AFC screwdriver combination
		"30209+30210": 30211, // plastic handle + shiny piece of metal = screwdriver
		"30210+30209": 30211, // shiny piece of metal + plastic handle = screwdriver

		// Amphitheatre prop combinations (using the magic pocket recipe)
		"30213+30214": 30206, // mask + waxy candle = bedazzled mask
		"30214+30213": 30206, // waxy candle + mask = bedazzled mask
		"30213+30215": 30206, // mask + lighter = bedazzled mask
		"30215+30213": 30206, // lighter + mask = bedazzled mask
		"30213+30216": 30206, // mask + rhinestones = bedazzled mask
		"30216+30213": 30206, // rhinestones + mask = bedazzled mask

		// Additional combinations for more gameplay options
		"30003+30004": 30007, // flyer + magical broomstick = enhanced broomstick
		"30004+30003": 30007, // magical broomstick + flyer = enhanced broomstick

		// Add more combinations as needed:
		// "item1Id+item2Id": resultItemId,
	}

	// Check both possible orderings
	key1 := fmt.Sprintf("%d+%d", item1Id, item2Id)
	key2 := fmt.Sprintf("%d+%d", item2Id, item1Id)

	if result, exists := combinations[key1]; exists {
		return result
	}

	if result, exists := combinations[key2]; exists {
		return result
	}

	// No valid combination found
	return 0
}
