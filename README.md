# Fjord Strike

A 3D jet game with real flight physics. Twenty-eight planes you can paint, bend and bolt parts on, online fights with friends or in random lobbies, four big maps with villages and wild animals, houses that break into pieces, ray-traced light, airfields where you can get out and walk around, six missions and an aircraft carrier. The game builds its worlds itself every time it starts.

This is a bigger version of [Fjord Strike by andreasgraykristoffersen](https://github.com/andreasgraykristoffersen/fjord-strike), who made the original game.

## [▶ Play now in your browser](https://danielgraykristoffersen.github.io/fjord-strike/)

Nothing to download. Use Chrome or Edge on a computer with a good graphics card. It needs an internet connection and takes a little while to start.

![Lined up on runway 36](pictures/takeoff.jpg)

## Play

**Windows:** download `Fjord.Strike.exe` from [Releases](../../releases/latest) and double-click it. Nothing to install, and everything except online play works offline. The file is not signed, so Windows may show a warning the first time.

**Linux (64-bit PC):** version 2 has no finished Linux file yet. You can build it yourself (see below), or download the older `Fjord-Strike-Linux.tar.gz` from [the original game](https://github.com/andreasgraykristoffersen/fjord-strike/releases/latest), then:

```sh
tar xzf Fjord-Strike-Linux.tar.gz
cd Fjord-Strike-Linux
./fjord-strike
```

If it stops with a message about "sandbox", which happens on newer Ubuntu, run these two lines once in that folder and start it again:

```sh
sudo chown root:root chrome-sandbox
sudo chmod 4755 chrome-sandbox
```

The Linux version is new. [An automatic test](https://github.com/andreasgraykristoffersen/fjord-strike/actions/workflows/linux.yml) starts it and flies on Ubuntu 22.04 and 24.04, but without a real graphics card. Please open an issue if it does not start for you.

**Browser:** [play here](https://danielgraykristoffersen.github.io/fjord-strike/), or download the code and open `index.html` in Chrome or Edge. This needs an internet connection.

![A rainbow Talon with a drill nose in the customizer](pictures/paint.jpg)

## What you can do

- **Flight school:** short lessons that teach you everything, one step at a time. With Flying on Easy there are four: flying, fighting, the airfield, and the rest. With Flying on Realistic there are five others: take off, turning and stalls, fighting, landing by hand, and the airfield. The box at the top says what to do and which key to press. If you crash you go on with the same step, and you can skip a step in the pause menu.
- **Delivery:** fly parcels to other airfields for coins. Pizza gets cold, eggs crack when you turn too hard, a piano makes the plane slow and heavy, thieves come after the secret box, and food for campers is dropped by parachute on the orange smoke. Press **E** on the ground to get another parcel.
- **Dogfight:** hunt waves of enemy jets with a gun and missiles. They shoot back, drop flares and turn away from your missiles. Bullets and missiles run out, and you only get new ones by landing, so do not waste them. While you land and stand on the ground the enemies wait. Enemies can never turn faster than your own plane can.
- **Parts break off:** wings, tail wings and fins that are hit a lot fall off. An enemy without a wing goes down. If you lose one you can still fly, but the plane rolls, sinks and turns badly. Lose both and you fall. A little picture shows how your plane is doing. A new wave or a landing repairs it.
- **Four levels:** Easy, Normal, Hard and Insane. Harder enemies are more, faster and better, and give more points.
- **Online:** everyone against everyone, up to eight players. Make a room and share its five-letter code, or join a random lobby.
- **Land and change your plane:** get out at an airfield, swap parts or the whole plane, and take off again. See below.
- **Customize:** change almost everything on every plane. See below.
- **Missions:** fly through rings, destroy radar stations, sink warships, defend the airfield, launch from the carrier and land on it again, go on safari, or land on the sea and rescue people from life rafts.
- **Roguelike:** choose your way on a map, win fights, take one of three parts after each, collect relics and beat three bosses. The run is saved, so you can go on later.
- **Storms and seaplanes:** set Weather to Storm for rain, lightning, wind and high waves. The Heron, or any plane with floats, lands on water.
- **Up close:** every plane has panels, rivets, soot, burnt metal at the engines and paint chipped down to the metal. Rain runs over it in storms. The Wear slider in the paint shop sets how worn it is.
- **Living world:** villages have gravel roads with cars and people who walk about and run inside when something explodes. Airfields have fuel trucks, luggage carts, fire engines and ground crew. The trucks stop for your plane.
- **Forests, sea and smoke:** different trees and bushes on every map, clear shallow water with foam on the beach, smoke that is lit by the fire inside it, and shock waves. The mirrors in the cockpit show what is behind you. Set **Quality** to Fast to turn the heavy parts off, or up to Ultra on a strong graphics card.
- **Time:** fly in golden light, by day, at sunset or at night under a moon and stars. Villages and airfields light up in the dark. A Roguelike run goes from day to sunset to night.
- **VR:** sit in a cockpit in real size, hold the stick and the throttle with your hands, and look around with your head. See below.
- **Free roam:** no enemies, fly where you like.
- **Easy flying:** point the mouse and the jet follows.
- **Realistic flying:** you hold the stick. Take off, raise the wheels, watch your speed and fuel, and land again.

![Inside the cockpit](pictures/cockpit.jpg)

Sit in the cockpit with **C**, or pick it in the menu. The screens work, and you can look around with the mouse while you hold **Q**.

Realistic flying has lift and drag that depend on the wing's angle, stalls and spins, engines that need time to reach full power, G-forces that darken your vision, thinner air up high, wind, bumps near mountains, flaps, landing gear and wheel brakes.

![Giraffes run from a low jet](pictures/animals.jpg)

## VR

You need a PC headset, or a Quest connected with its PC program (Meta Quest Link, SteamVR or Virtual Desktop), and a strong graphics card.

1. Start the headset's program on the computer and put the headset on once.
2. Open the game in Chrome or Edge. In the Windows version, press **VR in the browser** and it opens there for you. Coins and paint are saved separately in the browser.
3. Press **Fly in VR**.

| In the cockpit | |
| --- | --- |
| Grip button on the stick or the throttle | Hold it, then move your hand |
| Push the throttle past the click | Afterburner |
| Right trigger, **A**, **B** | Gun, missile, flares |
| Left trigger | Brakes |
| Left stick | Throttle and rudder |
| Right stick | Steer without holding the stick |
| Press the left stick in, the right stick in | Wheels, flaps |
| **X**, **Y** | Land or get out, menu |
| Touch a lever or button in the cockpit | Wheels, flaps, flares, smoke, lights, landing, sound, menu. **SEAT** puts your head back in the right place |

In menus, point with your hand and pull the trigger. A stick scrolls. On foot, walk with the left stick, turn with the right one, **X** changes the plane, **A** gets in and **B** jumps.

The round compass, the dials, the mirrors and the screens all work, and hard turns darken your view. If you get dizzy, choose **Calm** at VR ride in Settings. **VR grip** on Tap lets you hold the stick without squeezing all the time. Choosing another map or world size loads the game again, so press **Fly in VR** once more after that.

VR has been tested with a simulated headset, not with every real one. Please open an issue if something is wrong in yours.

## On the ground

Every map has a main base and three smaller airfields. Fly near one and press **T**: the plane lands by itself. Or land it yourself and stop. Press **T** to get out, and **T** again by the plane to change it: parts, paint, power, pilot, or a whole other plane. Press **E** to get back in. You can also choose **On foot** next to **Start** in Free mode.

Landing is the only way to get new bullets and missiles. It also repairs the plane and fills the tank. You can land in the middle of a dogfight, and in the missions where you shoot things.

Shooting down jets and finishing missions earns coins. Coins buy hats and animal friends who follow you around. Online, other players see you walk.

## Animals

29 kinds live on the maps, such as deer, bears, whales and seals in Fjords, elephants, giraffes and lions in Canyon, polar bears, penguins and narwhals in Frost, and parrots, horses and turtles in Islands. Herds run when you fly low, birds get out of your way, and whales jump. In **Free roam** the green dots on the map show the nearest kinds you have not met yet, and the game remembers the ones you have. In the **Safari** mission you find seven kinds as fast as you can. Animals cannot be hurt.

## Customize

Press **Customize** in the menu. It has nine pages:

- **Paint:** hold the mouse button on the plane and paint. Brush, soft brush, spray and eraser.
- **Colours and Stickers:** 27 patterns, 10 finishes, a separate pattern for the wings, over 70 stickers and flags, your own text and your own pictures.
- **Shape:** longer or bent wings, a longer nose, a wider body, a taller tail.
- **Parts:** noses (drill, sword, pig snout), wing tips, front wings, things on top (radar dish, giant duck, dragon spikes), under the belly, on the tail (dragon, peacock), and engine nozzles. **Every part changes how the plane flies.** Extra guns shoot more bullets at once but empty the plane faster, front wings turn better but slow you down, fuel tanks give a longer afterburner but make the plane heavy, and a giant duck is tough and slow. The page shows what each part does.
- **Power:** ten points to spend on engine, turning, armour, guns, afterburner and flares.
- **Effects:** coloured or rainbow smoke, flame shapes, light strips, bullet and flare colours, engine sound, and fireworks, hearts, stars or bubbles when you shoot one down.
- **Pilot:** a human or one of 16 animals, from panda to unicorn. Also helmet, visor, suit, glass, cockpit colours, a toy to bring along, a hat, and an animal friend who follows you on the ground.
- **Saved:** keep up to 30 looks, or put one on all planes.

![Painting stripes on a Raven with the mouse](pictures/painting.jpg)

The two **Surprise** buttons make a random look. Friends see your plane the way you built it when you play online.

## Planes

| Plane | What it is like |
| --- | --- |
| Raven | All-rounder. Good at everything. |
| Swift | Small and light. Turns and rolls fastest, but few missiles and thin armour. |
| Arrow | Delta wing. Very fast, six missiles, wide turns. |
| Ox | Slow tank with a monster gun and eight missiles. Best against ships and bases. |
| Talon | Wings point forward. Snaps around corners like nothing else. |
| Pike | Big twin-engine fighter. Eight missiles and lots of armour. |
| Kite | Sneaky canard jet. Fast, sharp nose, six missiles. |
| Needle | A rocket with tiny wings. Very fast in a line, hates turning. |
| Manta | One huge curved wing. Smooth, quick and steady. |
| Ghost | Black flying wing. Enemies need longer to spot you. |
| Stinger | Two tails and a gun nose. Easy to fly, hits hard. |
| Comet | Classic old jet. Two missiles, big cannons, happy flyer. |
| Dart | Tiny stunt jet. Hard to hit, spins like a top. |
| Whale | Giant bomber with four engines and ten missiles. Turns like a bus. |
| Wasp | Propeller fighter from long ago. Slow, but turns inside jets. |
| Moth | Two wings, one propeller. Slowest of all, but so much fun. |
| Heron | Seaplane with two floats. Lands on water, and on airfields too. |
| Condor | Wings that move. Wide for tight turns, folded back when you go fast. |
| Mule | Fat cargo plane with four propellers. Slow, steady and very strong. |
| Fork | Two bodies, two propellers, one pilot in the middle. A wall of bullets. |
| Bumble | A huge engine with tiny wings glued on. Fastest roller there is. |
| Shrike | Flies backwards, almost: small wings in front, propeller behind. |
| Robin | Three wings on top of each other. Turns on a coin. |
| Shadow | Long, black and faster than anything. Needs half the map to turn. |
| Swan | A boat with wings. Lands on water, carries four missiles and lots of armour. |
| Disc | A flying saucer. Nobody knows who built it. Spins and turns like crazy. |
| Cross | Four wings in a cross and four engines. Quick on every side. |
| Feather | Long, light glider with a little motor. Quiet, soft and hard to spot. |

Planes that crash into each other both take damage. The faster they meet, the worse it is.

## Online play

Pick **Online** in the menu, then **Make a room**, or type a code and press **Join**. The first to ten kills wins the round. The one who made the room decides the map and the flying mode, and the room closes when they leave. Everyone needs the same version of the game.

**Random lobby** puts you in a game with whoever else is looking. If nobody is there, you wait in a new lobby and can fly around until someone comes. You get a made-up name, and your own pictures and texts on the plane are not shown to others.

Players connect straight to each other, so they can see each other's internet address, which tells roughly where someone lives. Only share a code with people you know, and remember that in a random lobby they are strangers. The game warns about this the first time. The free [PeerJS](https://peerjs.com) service is used to find the room. On some networks a direct connection is not possible, and then you cannot join. Windows may ask if the game can use the network the first time.

## Maps

Fjords, Canyon (red desert), Frost (snow and sea ice) and Islands (beaches and lagoons). Under **World** you choose the size: Huge is four times the area of Small, which was the size before version 2. If the game starts slowly or stutters, try Small.

| | |
| --- | --- |
| ![The carrier off the canyon coast](pictures/canyon.jpg) | ![Sea ice in Frost](pictures/frost.jpg) |
| ![A lagoon in Islands](pictures/islands.jpg) | ![Lined up on runway 36 in Fjords](pictures/takeoff.jpg) |

## Controls

| Key | Easy | Realistic |
| --- | --- | --- |
| Mouse / arrows | Steer | Stick: roll and pitch |
| W / S | Throttle | Throttle, brakes |
| Shift | Afterburner (runs empty, then refills) | Afterburner (runs empty, then refills) |
| A / D | Roll | Rudder |
| Left click / Space | Gun | Gun |
| Right click / E | Missile | Missile |
| F | Flares | Flares |
| G | | Wheels up or down |
| V | | Flaps |
| T | Land at the nearest airfield, get out, change the plane | Get out when you have stopped, or land by itself |
| C | Sit in the cockpit, or go outside | Sit in the cockpit, or go outside |
| B | Smoke on or off | Smoke on or off |
| Z, X | Look at the target, look back | Look at the target, look back |
| Hold Q | Look around with the mouse | Look around with the mouse |
| M, P | Sound off or on, pause | Sound off or on, pause |

These are the keys from the start. Change any of them, and the controller buttons too, under **Settings**, **Change controls**. The volume bar is in **Settings** and on the pause screen.

On foot: walk with W A S D, look with the mouse, run with Shift, and jump with Space. By the plane, T changes it and E gets you back in.

### Controller

Plug in an Xbox, PlayStation or Nintendo controller and press a button. The menu then shows the right button names, and everything works with it: flying, menus, painting and typing a room code.

| Xbox | PlayStation | What it does |
| --- | --- | --- |
| Left stick | Left stick | Steer, or roll and pitch |
| Right stick | Right stick | Look around |
| RT | R2 | Gun |
| LT | L2 | Missile |
| B | Circle | Flares |
| A | Cross | Afterburner |
| RB, LB | R1, L1 | Faster, slower and brakes. In the menu: change plane |
| D-pad left, right | D-pad left, right | Roll, or rudder |
| Y, X | Triangle, Square | Wheels, flaps |
| D-pad up | D-pad up | Smoke |
| D-pad down | D-pad down | Land, get out, change the plane |
| Press the right or left stick | R3, L3 | Look at the target, look back |
| View, Menu | Create, Options | Cockpit, pause |

In **Settings** you can turn the stick around and switch the shaking off. In **Customize** the right stick moves the brush, RT paints, and LT with the right stick turns the plane.

**First take-off:** hold W (A on a controller), steer with A and D, pull the nose up gently at about 250 km/h, then press G.

**Landing:** put the wheels (G) and flaps (V) down, slow to about 280 km/h, and fly through the pink ring. Cut the power just above the runway, then hold S to brake.

**Carrier:** the catapult throws you off the deck when you hold W. To land, put the wheels down, fly through the pink ring and touch down where the wires are. They stop the plane.

![The jet breaks apart after a crash](pictures/crash.jpg)

## Build it yourself

The source is in `src/`. `build.sh` joins the parts into `index.html`.

```sh
bash build.sh
cd app
npm install
node prepare.js
npx electron-builder --win portable
bash linux.sh
```

The finished games end up in `dist/`. `linux.sh` makes the Linux file and also works in Git Bash on Windows.

## Made with

[three.js](https://threejs.org) (MIT), [PeerJS](https://peerjs.com) (MIT), [Electron](https://www.electronjs.org) (MIT), and the fonts B612, B612 Mono and Saira Extra Condensed (SIL Open Font License). The land, trees, sea, clouds, jets and sounds are all made by code. Written with Claude Code.
