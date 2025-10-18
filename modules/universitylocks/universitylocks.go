package universitylocks

import (
	"github.com/GoMudEngine/GoMud/internal/events"
	"github.com/GoMudEngine/GoMud/internal/plugins"
	"github.com/GoMudEngine/GoMud/internal/rooms"
)

var (
	// Counter to track turns - we'll re-lock every 5 turns
	turnCounter uint64 = 0
)

func init() {
	// Create a new plugin for university locks
	_ = plugins.New(`university-locks`, `1.0`)

	// Register the NewTurn event listener to handle periodic re-locking
	events.RegisterListener(events.NewTurn{}, HandleNewTurn)
}

// HandleNewTurn processes each new turn and re-locks university doors every 5 turns
func HandleNewTurn(e events.Event) events.ListenerReturn {
	_, typeOk := e.(events.NewTurn)
	if !typeOk {
		return events.Continue
	}

	// Increment our turn counter
	turnCounter++

	// Only re-lock every 5 turns
	if turnCounter%5 != 0 {
		return events.Continue
	}

	// Re-lock all doors in the university zone
	RelockUniversityDoors()

	return events.Continue
}

// RelockUniversityDoors finds all rooms in the university zone and re-locks any unlocked exits
func RelockUniversityDoors() {
	// Get all room IDs in the university zone
	universityRoomIds := rooms.GetAllZoneRoomsIds("University")

	if len(universityRoomIds) == 0 {
		return
	}

	// Process each room in the university zone
	for _, roomId := range universityRoomIds {
		// Load the room
		room := rooms.LoadRoom(roomId)
		if room == nil {
			continue
		}

		// Check all exits in this room
		for exitName, exitInfo := range room.Exits {
			// Only process exits that have locks
			if !exitInfo.HasLock() {
				continue
			}

			// If the exit is unlocked, re-lock it
			if !exitInfo.Lock.IsLocked() {
				room.SetExitLock(exitName, true)
			}
		}

		// Also check temporary exits from mutators if any exist
		for mut := range room.ActiveMutators {
			spec := mut.GetSpec()
			for exitName, exitInfo := range spec.Exits {
				// Only process exits that have locks
				if !exitInfo.HasLock() {
					continue
				}

				// If the exit is unlocked, re-lock it
				if !exitInfo.Lock.IsLocked() {
					// For mutator exits, we need to update the mutator spec
					exitInfo.Lock.SetLocked()
					spec.Exits[exitName] = exitInfo
				}
			}
		}
	}
}
