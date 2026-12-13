# Blood Rooms VR

A gory horror VR game prototype built with three.js and WebXR. Plays in a headset browser (Meta Quest Browser) or on desktop and touch screens.

## Modes
- **Regular**: FNAF-inspired map and the Mines (mine gems to earn currency). Someone random is "it"; you can be the monster.
- **Be the Monster**: Backrooms, Pool, School, Factory maps with 1 Monster, 2 Monsters, Infection and Shapeshifter types.
- **Round rules**: 5-minute round, then survivors get a gun for 1 minute to kill the monster. AI players fill the room when you are alone.
- **Grab and rip**: as a monster, get close and click, press E or pull the trigger to grab a survivor. After a short struggle the head is ripped off, revealing bones and guts, and only then do they die. In Infection mode grabbed survivors turn into monsters instead.
- **Shapeshifter**: the monster looks like a normal survivor. When it grabs someone it crawls out of its body (leaving a gutted husk), rips the victim's head off, then slips into the victim's body and blends in again. All shapeshifters are forced out at gun time.
  - Player controls: Q (desktop), grip button (VR) or the SHIFT button (touch) crawls you out of your disguised body. You see hands in first person: skin-colored when disguised, clawed when in monster form.
- **Gun**: reset every round and only given to survivors for the final minute.
- **Home**: shop with cosmetics, mirror, and a computer for color codes and friend codes (online play is not implemented yet).
- **Maps**: textured rooms with wall collision, flickering lights and props (Backrooms maze, pool hall, school with classrooms, factory, FNAF pizzeria with animatronics and office, mines with rails and lanterns). Choose "AI Monster Pack" so AI players join you as monsters.

## Controls
| Platform | Move | Look | Shoot |
|---|---|---|---|
| VR | Left stick | Head, right stick turns | Trigger |
| Desktop | WASD | Mouse | Click |
| Touch | Drag left half | Drag right half | Tap |

## Run locally
```bash
python3 -m http.server 8000
```
Open http://localhost:8000. WebXR needs https or localhost.

## Play on GitHub Pages (works in Quest)
1. Push this repo to GitHub.
2. Settings > Pages > Source: `main` branch, `/ (root)`.
3. Open the https Pages link in the Meta Quest Browser and press **ENTER VR**.

## Files
- `index.html`: page shell
- `style.css`: menu and HUD styles
- `game.js`: all game logic

## Known limitations
- Friend codes are saved only locally; real multiplayer needs a server.
- Hats from the shop are not rendered on the model yet.
- Prototype visuals: simple blocky models and blood particles.
