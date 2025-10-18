# University Adventure - Complete Implementation Guide

## Overview
This is a complete puzzle-based adventure set in a university environment. Players start in Bryan Hall 310 and must solve interconnected puzzles to progress through various locations, ultimately reaching the Orb of Learning.

## Adventure Flow

### Starting Point: Bryan Hall 310 (Room 2000)
- **Objective**: Find the wheelie chair to unlock the north exit
- **Key Item**: wheelie chair (itemid: 30000)
- **NPC**: djd - A stick-figure bobblehead on a skateboard
- **Exit**: North to Lawn (locked until wheelie chair is obtained)

### Central Hub: Lawn (Room 2001)
- **Description**: The main hub with multiple locked exits
- **Key Items Available**:
  - coffee cup (itemid: 30001) - unlocks Shannon Library
  - goggles (itemid: 30002) - unlocks AFC (wearable)
  - flyer (itemid: 30003) - unlocks Amphitheatre
  - magical broomstick (itemid: 30004) - unlocks Dark Alley
- **NPC**: group of picnickers
- **Unlocked Exits**: Garden (southeast), back to Bryan Hall 310

### Shannon Library (Room 2002)
- **Objective**: Use book of secret passwords on computer to create piece of paper
- **Key Items**:
  - computer (itemid: 30018) - container that needs password
  - book of secret passwords (itemid: 30019) - ingredient for computer
  - piece of paper (itemid: 30005) - created by combining book + computer
- **NPC**: librarian
- **Exit**: North to Steam Tunnels (locked until piece of paper obtained)

### Amphitheatre (Room 2004)
- **Objective**: Create bedazzled mask using magic pocket
- **Key Items**:
  - mask (itemid: 30013) - ingredient
  - waxy candle (itemid: 30014) - ingredient
  - lighter (itemid: 30015) - ingredient
  - rhinestones (itemid: 30016) - ingredient
  - magic pocket (itemid: 30017) - container for combining ingredients
  - bedazzled mask (itemid: 30006) - created by combining all ingredients
- **NPCs**: weeping thespian, propmaster
- **Exit**: North to Shannon Library (locked until bedazzled mask obtained)

### Aquatic & Fitness Center (Room 2003)
- **Objective**: Create screwdriver to open metal grate
- **Key Items**:
  - plastic handle (itemid: 30009) - dropped by lifeguard
  - shiny piece of metal (itemid: 30010) - found in pool
  - screwdriver (itemid: 30011) - created by combining handle + metal
- **NPC**: lifeguard (drops plastic handle)
- **Exit**: North to Dark Alley II (locked until screwdriver obtained)

### Dark Alley I (Room 2005)
- **Objective**: Defeat elderly wizard to obtain suction cup gloves
- **NPC**: elderly wizard (hostile, drops suction cup gloves)
- **Key Item**: suction cup gloves (itemid: 30007) - wearable key
- **Exit**: Northwest to Steam Tunnels (locked until gloves obtained)

### Dark Alley II (Room 2007)
- **Description**: Aftermath of battle with injured wizard
- **Key Item**: lightbulb (itemid: 30012) - inventory item
- **NPC**: injured wizard (non-hostile)
- **Exits**: All unlocked

### Steam Tunnels (Room 2008)
- **Objective**: Create pencil and paper using beach bucket
- **Key Items**:
  - beach bucket (itemid: 30022) - container for combining items
  - Various ingredient items (pineapple, broken pickaxe, golf tee, rubber chicken, plastic trumpet)
  - pencil and paper (itemid: 30008) - created by putting 2+ ingredients in bucket
- **NPC**: mutant gecko
- **Exit**: North to Orb of Learning (locked until pencil and paper obtained)

### Garden (Room 2006)
- **Objective**: Use play button to watch journey montage
- **Key Item**: play button (itemid: 30028) - action item
- **Exits**: All unlocked

### Final Destination: Orb of Learning (Room 2009)
- **Objective**: Use scribe box to complete the adventure
- **Key Item**: box (itemid: 30029) - scribe box for final reflection
- **No exits** - final destination

## Item Combinations

### 1. Computer + Book of Secret Passwords = Piece of Paper
- Location: Shannon Library
- Use book on computer with password "Mario Kart"

### 2. Mask + Lighter + Candle + Rhinestones = Bedazzled Mask
- Location: Amphitheatre
- Put all ingredients in magic pocket

### 3. Plastic Handle + Shiny Metal = Screwdriver
- Location: AFC
- Combine the two items

### 4. Any 2+ Ingredient Items + Beach Bucket = Pencil and Paper
- Location: Steam Tunnels
- Put ingredients in beach bucket

## Key Features

### Locked Exits
All major progression requires specific key items:
- wheelie chair → Lawn (2000→2001)
- coffee cup → Shannon Library (2001→2002)
- goggles → AFC (2001→2003)
- flyer → Amphitheatre (2001→2004)
- magical broomstick → Dark Alley (2001→2005)
- piece of paper → Steam Tunnels (2002→2008)
- bedazzled mask → Shannon Library (2004→2002)
- screwdriver → Dark Alley II (2003→2007)
- suction cup gloves → Steam Tunnels (2005→2008)
- pencil and paper → Orb of Learning (2008→2009)

### NPC Interactions
- **djd**: Provides hints about wheelie chairs
- **lifeguard**: Drops plastic handle
- **elderly wizard**: Hostile, drops suction cup gloves
- **weeping thespian**: Needs bedazzled mask
- **propmaster**: Has magic pocket for combining items
- **mutant gecko**: Provides wisdom about trying

### Special Mechanics
- **Wearable keys**: goggles and suction cup gloves
- **Container combinations**: computer, magic pocket, beach bucket
- **Combat**: Elderly wizard must be defeated
- **Reflection**: Final scribe box asks for player thoughts

## Implementation Notes

### Files Created
- **Rooms**: 10 room files (2000-2009) with scripts
- **Mobs**: 9 NPC files with behaviors and drops
- **Items**: 30 item files with various types and combinations
- **Conversations**: 3 conversation files for NPC interactions
- **Buffs**: 1 buff file for underwater vision
- **Scripts**: Room and mob scripts for special interactions

### Technical Features
- Locked exits with specific key requirements
- Item combination system
- NPC death drops
- Wearable items with buffs
- Container interactions
- Progressive puzzle solving
- Multiple solution paths
- Final reflection system

## Gameplay Tips

1. **Explore thoroughly**: Look at all nouns and examine items
2. **Talk to NPCs**: They provide hints and drop important items
3. **Combine items**: Many puzzles require combining multiple items
4. **Wear items**: Some keys are wearable (goggles, gloves)
5. **Defeat the wizard**: Combat is required to progress
6. **Use containers**: Computer, magic pocket, and beach bucket are key
7. **Reflect at the end**: The scribe box completes your journey

This adventure demonstrates the full capabilities of the GoMud engine, including complex item interactions, NPC behaviors, locked progression, and meaningful storytelling. 