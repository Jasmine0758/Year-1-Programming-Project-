# 2D Side-Scrolling Car Game (p5.js)
 
A side-scrolling driving game built with p5.js. Keep your car fuelled, jump the canyons and reach the flagpole at the end of the road to win.

## What you need
 
- **A web browser** (Chrome, Edge, Firefox or Safari). The game runs in the browser because it is built with p5.js, so there is nothing to compile or install.

- **A way to start a small local web server.**:
- **VS Code** with the *Live Server* extension, or
- **Node.js** (for `npx http-server`).

The game loads its sound effects with `loadSound()`. Browsers block that when a page is opened straight from disk (a `file://` address), so the game needs to be served over `http://`. Without a server you typically get a blank page or an error in the console.

## Project files
 
Make sure the folder looks like this before you run anything:
 
```
project-folder/
├── index.html           # Entry point: loads the libraries and scripts
├── sketch.js            # Main game logic (setup, draw, controls, collisions)
├── character.js         # Drawing of the car in each state
├── scene.js             # Clouds, mountains, trees, rest stops, ground
├── p5.min.js            # p5.js library
├── p5.sound.min.js      # p5 sound library
└── assets/
    ├── GameOverSound.mp3
    ├── gameRestart.mp3
    ├── gameCharPlummeting.mp3
    ├── itemPickUp.mp3
    └── GameWin.mp3
```

Two things to check here:
 
1. **The five `.mp3` files must be inside a folder named `assets`.** `sketch.js` loads them from `assets/` in `preload()`, and the game cannot start until every file has loaded.
2. **File names must match exactly, including capital letters** (for example `GameOverSound.mp3`, not `gameoversound.mp3`). Some servers and operating systems treat names as case-sensitive. If your downloaded copies have a prefix (such as `e2490f0a-itemPickUp.mp3`), remove the prefix.
 
`p5.sound.js` (the non-minified version) is optional. `index.html` uses `p5.sound.min.js`.


### Option B: VS Code Live Server
 
1. Install the **Live Server** extension in VS Code, if you haven't already. It provides the local server so you don't need a terminal.
2. Open the project folder in VS Code with *File → Open Folder*. Live Server serves the folder you opened, so assets can be found.
3. Right-click `index.html` and choose **Open with Live Server**. It opens the game in your browser and reloads it automatically whenever you save a file, which is handy while developing.
 
### Option C: Node.js
 
1. **Open a terminal in the project folder.** The server serves the folder it is started in, so the game files and assets must be inside it.
2. **Start the server:**
```
npx http-server -p 8000
```
   The first time you run this, `npx` will say that it needs to install the `http-server` package and ask you to confirm. Type `y` and press Enter. The server is not part of the game; it is a separate tool that `npx` downloads for you, which is why it asks first. This needs an internet connection the first time, and it is remembered afterwards, so you won't be asked again.
3. **Open `http://localhost:8000` in your browser.** This is the same address as in Option A.
4. **Stop the server** with `Ctrl + C` when you're done.


## Controls
 
| Key | Action |
|-----|--------|
| **Right arrow** | Drive right |
| **Left arrow** | Drive left |
| **Up arrow** | Jump (only works while on the ground) |
| **1** | Change car colour to red |
| **2** | Change car colour to sky blue |
| **3** | Change car colour to yellow |
| **R** | Restart (only after the game has ended) |
 
The start screen shows the colour hint. **Press any key to begin.** The hint disappears, and the browser also unlocks audio playback, which it blocks until you interact with the page.
 
## How to play
 
- **Goal:** drive to the **flagpole** at the far end of the road. Reaching it raises the flag, plays the win sound, sets off fireworks and shows **YOU WIN!**
- **Fuel:** the orange bar at the top left is your fuel. It drains constantly. Pick up the red **FUEL** cans to add fuel (up to the maximum of the bar). If the fuel runs out, the game ends.
- **Score:** each fuel can you collect adds 1 to your score (shown next to the bar).
- **Canyons:** the black gaps in the road. Drive over one while on the ground and you plummet. You lose a life, the fuel and score reset, and you restart from the beginning. Jump over them with the Up arrow.
- **Lives:** you start with 3 (shown under the score). When they're gone, you see **GAME OVER!**
- **Restart:** press **R** after a win or game over to start a fresh game with 3 lives.
 
