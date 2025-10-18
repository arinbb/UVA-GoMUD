# GoMud Changelog

## [Unreleased] - 2024-12-19

### Added
- **Admin Feedback System**: New `/submit` command for players to send feedback directly to admin inboxes
- **Submission Machine**: Enhanced in-game item that processes player notes and forwards them to administrators
- **Enhanced Use Command**: Dual syntax support for item combinations (`USE METAL HANDLE` and `USE METAL WITH HANDLE`)
- **Comprehensive Help**: New help template for the use command explaining both syntaxes
- **Player Guide Updates**: Enhanced playing guide with item interaction and feedback submission instructions
- **Beach Bucket Rewards**: Players now receive pencil and paper key item when placing 2+ accepted items in beach bucket

### Changed
- **Use Command Logic**: Improved parsing to support both direct and "WITH" syntax for item combinations
- **Error Handling**: Better user feedback for invalid item combinations
- **Documentation**: Updated multiple README files to reflect new features
- **Container Emptying**: Changed beach bucket and magic pocket containers to empty every 75 rounds instead of 15 rounds
- **Submit Command**: Removed note item requirement - players can now submit feedback directly without needing notes or Scribe skill

### Fixed
- **Panic Prevention**: Fixed index out of range panic in Use command when handling empty strings
- **Safety Checks**: Added proper bounds checking for command parsing
- **Array Access**: Prevented crashes from accessing empty string arrays
- **Magic Pocket Emptying**: Fixed magic pocket container not emptying due to incorrect room ID (was 2000, should be 2004)

### Technical Details
- **New Command**: `submit` command registered in usercommands system
- **Enhanced Parsing**: Use command now detects "WITH" syntax automatically
- **Admin Integration**: Player feedback automatically routed to all admin users (online and offline)
- **Rich Metadata**: Feedback includes player info, location, timestamp, and physical note items
- **Recipe System**: Automatic item combination using existing GetCombineRecipe function
- **Container Management**: Beach bucket and magic pocket containers now empty every 75 rounds via NewRound hook
- **Beach Bucket Mechanism**: Automatically gives pencil and paper key item (ID 30208) when 2+ accepted items are placed

### Files Modified
- `internal/usercommands/use.go` - Enhanced with dual syntax support
- `internal/usercommands/submit.go` - New command for admin feedback
- `internal/usercommands/usercommands.go` - Registered submit command
- `internal/hooks/NewRound_AutoHeal.go` - Changed container emptying frequency from 40 to 15 rounds
- `_datafiles/world/default/items/other-0/28-submission_machine.js` - Enhanced submission processing
- `_datafiles/world/default/templates/help/use.template` - New help documentation
- `README.md` - Added recent features section
- `notes.md` - Documented completed features
- `_datafiles/guides/playing/README.md` - Added new command examples
- `internal/usercommands/README.md` - Documented new commands
- `_datafiles/guides/building/scripting/SCRIPTING_ITEMS.md` - Added submission machine example

### Breaking Changes
None - All changes are backward compatible.

### Migration Notes
- Existing `USE METAL HANDLE` commands continue to work unchanged
- New `USE METAL WITH HANDLE` syntax provides alternative option
- Submit command now works without requiring note items or Scribe skill
- All existing functionality preserved
