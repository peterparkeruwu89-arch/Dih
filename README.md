# AXO TAG — Meta Quest 3 / 3S Unity Starter

A cartoony VR tag-game prototype starter built around the blue axolotl concept. This is **source code and a Unity setup scaffold**, not a compiled Quest APK and not yet an online multiplayer release.

## Included
- `AxoArmLocomotion.cs`: prototype hand-push locomotion using tracked hand transforms and Rigidbody collision checks.
- `AxoPlayer.cs`: player identity, color variants, and simple animated gill transforms.
- `AxoGameManager.cs`: Casual, Tag, Infection, Hunt, and Paintbrawl round logic.
- `AxoMapManager.cs`: Jungle, Mountains, Ocean, and Caves map switching/spawn-point selection.
- `AxoTagTrigger.cs`: tag collision hook.
- `ArtReference/Blue_Axolotl_Concept.png`: visual reference for creating the actual 3D player model.

## Required setup
1. Install Unity Hub and a Unity LTS version supported by the current Meta Quest developer toolchain.
2. Create a 3D (URP optional) Unity project and install Meta XR All-in-One SDK (or configure OpenXR + XR Interaction Toolkit).
3. Switch Build Settings to Android. Enable the Android Build Support modules in Unity Hub.
4. Add the `Assets/AxoTag` folder from this starter to the Unity project's Assets folder.
5. Create an XR Origin / camera rig. Add a Rigidbody and capsule collider to the player root; attach `AxoArmLocomotion`; assign the left and right tracked controller/hand transforms.
6. Put climbable geometry on the locomotion layer mask. Tune hand radius, push multiplier, and max speed in-headset.
7. Build the axolotl as a **3D rigged model**: rounded head/body, six gill fronds, belly patch, eyes, mouth, arms/hands, and animated limbs. Assign its renderers and gill transforms to `AxoPlayer`. The included PNG is only a reference image; it is not a mesh or rig.
8. Create four map roots (Jungle, Mountains, Ocean, Caves), add spawn transforms, and populate `AxoMapManager.maps`.
9. Add `AxoGameManager` to a scene object, register player instances, and connect a simple lobby/menu UI to `StartRound` and `LoadMap`.
10. Configure Quest permissions, OpenXR controller profiles, Android settings, performance, and test on Quest 3/3S before distribution.

## Game modes
- **Casual:** free exploration; no timer.
- **Tag:** tagged player(s) can tag others; adapt initial IT assignment to your lobby rules.
- **Infection:** one initial infected player spreads infection; infected team wins when everyone is infected.
- **Hunt:** one target is selected; hunters win by catching them.
- **Paintbrawl:** includes a paint-hit event hook; add projectile visuals, teams, scoring, and respawns.
- **Private Rooms:** planned lobby feature; room codes and invite-only networking are not implemented in this offline scaffold.

## Maps
- **Jungle:** canopy paths, treehouses, vines, and branch routes.
- **Mountains:** cliffs, snow platforms, caves, and launch routes.
- **Ocean:** underwater-themed platforms, coral structures, and air-pocket areas. (Use comfortable movement and clear orientation cues.)
- **Caves:** tunnels, crystals, vertical shafts, and hidden routes.

## Important implementation status
This starter does not include a finished 3D character mesh, finished map assets, polished menus/audio, a multiplayer networking backend, matchmaking/private room codes, or a signed APK. The included game-mode logic is a prototype foundation and requires scene wiring, playtesting, and further implementation. For online play, integrate a networking solution (for example, Photon Fusion or Unity Netcode for GameObjects) and make the server authoritative for tags, round state, and room membership.
