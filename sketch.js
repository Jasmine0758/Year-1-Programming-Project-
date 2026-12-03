let gameChar_x;
let gameChar_y;
let gameChar_width;
let gameChar_world_x;
let game_score;

let canyon_X;
let canyonWidth;
let floorPos_y;
let collectables;
let scrollPos;
let flagpole;
let lives;
let gameOver;

let isLeft;
let isRight;
let isFalling;
let isPlummeting;

let emitter;
let deadParticleCount = 0;
let emitter1, emitter2, emitter3;

let gameInstructions = "Press 1 for Red, 2 for Skyblue, 3 for Yellow";

// Variables for sound effect
let gameOverSound;
let gameRestartSound;
let isPlummetingSound;
let collectableSound;
let GameWinSound;
let gameOverPlayed = false;

function preload() {

  soundFormats('mp3', 'wav');

  gameOverSound = loadSound('assets/GameOverSound.mp3');
  gameRestartSound = loadSound('assets/gameRestart.mp3');
  isPlummetingSound = loadSound('assets/gameCharPlummeting.mp3');
  collectableSound = loadSound('assets/itemPickUp.mp3');
  GameWinSound = loadSound('assets/GameWin.mp3');
  isPlummetingSound.setVolume(0.1);
  gameOverSound.setVolume(0.1);
}

function setup() {
  createCanvas(1024, 576);

  flagpole = new Flagpole(4200);

  emitter1 = new Emitter(width / 2 - 20, floorPos_y - 50, 0, -5, 7, color(255, 50, 50));
  emitter2 = new Emitter(width / 2 + 20, floorPos_y - 50, 0, -5, 7, color(50, 255, 50));
  emitter3 = new Emitter(width / 2, floorPos_y - 100, 0, -5, 7, color(50, 50, 255));

  lives = 3; 
  gameOver = false;
  gameStarted = false;

  init(); 
}

/* --------------------------------------------------
INITIALIZE VARIABLES
-------------------------------------------------- */
function init() {
  floorPos_y = height * 3 / 4;
  floorPos_x = 0;
  gameChar_x = width / 4;
  gameChar_y = floorPos_y;
  gameChar_width = 90;
  carWidth = 90;
  carHeight = 50;
  carColour = 'yellow'

  setupScene(); // Call the setupScene in scene.js

  fuel = maxFuel = 100; // Maximum fuel capacity
  fuelItemValue = 10; // Each collectable adds 10 fuel
  scrollPos = 0;
  gameChar_world_x = gameChar_x;
  game_score = 0;
  speed = 2;
  collectableCount = 500;
  canyonCount = 12;

  isLeft = false;
  isRight = false;
  isFalling = false;
  isPlummeting = false;

  canyons = [];
  let lastCanyon_X = 600;
  for (let i = 0; i < canyonCount; i++) {
    let canyon = createCanyon(lastCanyon_X);
    canyons.push(canyon);
    lastCanyon_X = canyon.canyon_X + canyon.canyonWidth + random(100, 200);
  }

  collectables = [];
  let lastCollectable_X = 0;
  for (let i = 0; i < collectableCount; i++) {
    let collectable = createCollectable(lastCollectable_X);
    collectables.push(collectable);
    lastCollectable_X = collectable.collectable_X + random(100, 200);
  }
}

function draw() {
  background(175, 238, 238); // Fill the sky blue

  // Draw the road
  noStroke();
  fill(160, 160, 160);
  rect(0, floorPos_y, width, height - floorPos_y);

  push();
  translate(scrollPos, 0);

  // Draw environment elements
  drawClouds();
  animateClouds();
  drawMountains();
  drawTrees();
  drawrestStops()

  // Draw the collectables and canyons
  drawCanyons();
  if (!isPlummeting){
    moveCanyons (speed); 
    isPlummetingSound.play 
  }
  drawCollectables(); // Draw all collectables

  // Draw flagpole 
  flagpole.draw();

  pop();

  // Draw UI elements 
  drawProgressBar();
  resetProgressBar(); // To reset progress bar when game char is reset
  displayLives();
  drawGameOver();

  // To display instructions at the start of the game only 
  if (!gameStarted) {
    fill(0);
    textSize(20);
    text(gameInstructions, width / 3.5, 100);
  }

  // If the flagpole is reached, trigger the firework effect
  if (flagpole.isReached) {
    emitter1.drawAndUpdateParticles();
    emitter2.drawAndUpdateParticles();
    emitter3.drawAndUpdateParticles();
  }

  // Simulate fuel consumption over time
  if (fuel > 0 && isPlummeting == false) {
    fuel -= 0.2;
  } else if (fuel < 0) {
    fuel = 0; 
  }
  if (isLeft && isFalling) {
    drawGameCharIsLeftAndIsFalling();
  }
  else if (isRight && isFalling) {
    drawGameCharIsRightAndIsFalling();
  }
  else if (isLeft) {
    drawGameCharIsLeft();
  }
  else if (isRight) {
    drawGameCharIsRight();
  }
  else if (isFalling || isPlummeting) {
    drawGameCharIsFallingOrIsPlummeting();
  }
  else {
    drawGameCharStandingFront();
  }

/* --------------------------------------------------
INTERACTION CODE
-------------------------------------------------- */
  // Conditional statements to move the game character
  if (isPlummeting) {
    gameChar_y += 10; // Simulate plummeting 
    if (!isPlummetingSound.isPlaying()) {
      isPlummetingSound.play();
    }
    if (gameChar_y > height * 2) {
      isPlummetingSound.stop();
      resetGameChar(); // Reset gameChar to the starting position after plummeting
    }
    return;
  }
  if (gameChar_y < floorPos_y) {
    gameChar_y += 2; // Apply gravity
    isFalling = true;
  } else {
    isFalling = false;
  }
  if (isLeft == true) {
    // If gameChar is within original frame
    if (gameChar_x > width * 0.2) {
      gameChar_x -= 5;
    } else {
      scrollPos += 5;
    }
  }
  else if (isRight == true) {
    // If gameChar is within original frame
    if (gameChar_x < width * 0.8) {
      gameChar_x += 5;
    } else {
      scrollPos -= 5;
    }
  }

  gameChar_world_x = gameChar_x - scrollPos;

  checkIfGameCharInAnyCollectableRange();
  checkIfGameCharIsOverAnyCanyons();
  checkIfGameCharReachFlagpole();
}

/* --------------------------------------------------
 CHECK COLLISION FUNCTIONS
-------------------------------------------------- */
function checkIfGameCharInAnyCollectableRange() {
  for (let i = 0; i < collectables.length; i++) {
    checkIfGameCharInCollectableRange(collectables[i]);
  }
}

function checkIfGameCharInCollectableRange(collectable) {
  if (collectable.isFound == false) {
    let d = dist(gameChar_world_x, gameChar_y, collectable.collectable_X, collectable.collectable_Y);
    if (d < 60) {
      collectable.isFound = true;
      fuel = min(fuel + fuelItemValue, maxFuel); // Add fuel but do not exceed max fuel
      game_score++;
      collectableSound.play();
    }
  }
}

function checkIfGameCharIsOverAnyCanyons() {
  for (let i = 0; i < canyons.length; i++) {
    checkIfGameCharIsOverCanyon(canyons[i]);
  }
}

function checkIfGameCharIsOverCanyon(canyon) {
  // Check if game char is on the floor
  let cond1 = gameChar_y == floorPos_y
  let cond2 = gameChar_world_x - gameChar_width / 2 > (canyon.canyon_X);
  let cond3 = gameChar_world_x + gameChar_width / 2 < (canyon.canyon_X + canyon.canyonWidth);

  if (cond1 && cond2 && cond3) {
    isPlummeting = true;
  }
}

function checkIfGameCharReachFlagpole() {
  // Check if the flag has reached
  if (!flagpole.isReached) {
    // Calculate the distance between the game character and the flagpole
    let d = dist(gameChar_world_x, gameChar_y, flagpole.x_pos, floorPos_y);

    // Check if the character is within 10 pixels of the flagpole's X position
    if (d < 10) {
      console.log("Flagpole reached at X: " + flagpole.x_pos); // Log if the flag is reached

      flagpole.isReached = true;
      gameOver = true; 

      GameWinSound.play();
      triggerFireworks();
    }
  }
}

/* ------------------------------------------------
GAME CHAR RESET 
-------------------------------------------------- */
function resetGameChar() {
  if (gameChar_y > height) {
    lives--;
  } if (lives > 0) {
    gameChar_x = 250;
    init(); // Reset character and other variables
    gameChar_y = floorPos_y;
    isPlummeting = false;
  } else {
    gameOver = true;
  }
}

/* ------------------------------------------------
COLLECTABLE FUNCTIONS
-------------------------------------------------- */
function createCollectable(lastCollectable_X) {

  let collectable_X = lastCollectable_X + random(100, 200);
  let collectable_Y = random(floorPos_y - 90, floorPos_y - 40);
  let collectableSize = 30;

  let collectable = new Collectable(collectable_X, collectable_Y, collectableSize);
  return collectable;
}

function Collectable(collectable_X, collectable_Y, collectableSize) {

  this.collectable_X = collectable_X;
  this.collectable_Y = collectable_Y;
  this.collectableSize = collectableSize;
  this.isFound = false;

  this.draw = function () {
    if (!this.isFound) {

      //collectable cap
      fill(0);
      rectMode(CENTER);
      rect(this.collectable_X + 5, this.collectable_Y - this.collectableSize * 0.45, this.collectableSize * 0.25, this.collectableSize * 0.2, 1);
      rectMode(CORNER);

      //collectable base
      fill(153, 0, 0);
      rect(this.collectable_X, this.collectable_Y - 2, this.collectableSize, this.collectableSize, 5);

      //top left of collectable
      rect(this.collectable_X, this.collectable_Y - this.collectableSize * 0.4, this.collectableSize * 0.4, this.collectableSize * 0.5);

      //top right of collectable
      rect(this.collectable_X + this.collectableSize * 0.7, this.collectable_Y - this.collectableSize * 0.4, this.collectableSize * 0.3, this.collectableSize * 0.5);

      //handle of collectable
      fill(153, 0, 0);
      rect(this.collectable_X, this.collectable_Y - this.collectableSize * 0.4, this.collectableSize * 0.8, this.collectableSize * 0.1);

      //anchor point of rest stop
      fill(255, 0, 0); // Red for anchor point
      ellipse(this.collectable_X, this.collectable_Y, 10, 10);

      //text on collectable item
      fill(255);
      textSize(12);
      textFont('Monaco');
      textAlign(CENTER);
      text("FUEL", this.collectable_X + this.collectableSize / 2, this.collectable_Y + this.collectableSize / 2);
    }
  }
}

function drawCollectables() {
  for (let i = 0; i < collectables.length; i++) {
    let collectable = collectables[i];
    collectable.draw();
  }
}

/* --------------------------------------------------
CANYON FUNCTIONS
-------------------------------------------------- */
function createCanyon(lastCanyon_X) {
  let canyon_X = lastCanyon_X + random(50, 200);
  let canyonWidth = random(120, 160);

  let canyon = new Canyon(canyon_X, canyonWidth);
  return canyon;
}

function drawCanyons() {
  for (let i = 0; i < canyons.length; i++) {
    canyons[i].draw();
  }
}

function Canyon(canyon_X, canyonWidth) {

  this.canyon_X = canyon_X;
  this.canyonWidth = canyonWidth;

  this.draw = function () {

    //fill(64, 64, 64);
    fill(0);
    noStroke();
    rect(this.canyon_X, floorPos_y, this.canyonWidth, height - floorPos_y);

    //anchor point for canyon
    fill(255, 0, 0);
    ellipse(this.canyon_X, floorPos_y, 10, 10);
  }

  this.move = function (speed) {
    this.canyon_X -= speed;
  }
}

function moveCanyons(speed) {
  for (let i = 0; i < canyons.length; i++) {
    let canyon = canyons[i];
    canyon.move(speed);
    if (!isPlummeting){
    }
  }
}

/* --------------------------------------------------
FLAGPOLE FUNCTION 
-------------------------------------------------- */
function Flagpole(x_pos) {

  this.x_pos = x_pos;
  this.isReached = false;

  this.draw = function () {
    // Draw the pole
    fill(224, 224, 224);
    rect(this.x_pos, floorPos_y - 170, 6, 170);

    // Draw the flag
    fill(255);
    if (this.isReached == false) {
      console.log(this.x_pos)

      // Flag down
      triangle(
        this.x_pos + 5, floorPos_y - 50,    // Top-left of the flag
        this.x_pos + 5, floorPos_y - 90,    // Bottom-left of the flag
        this.x_pos + 100, floorPos_y - 70   // Bottom-right of the flag);
      );
    } else {

      // Flag up
      triangle(this.x_pos + 5, floorPos_y - 150, // Top-left of the flag
        this.x_pos + 5, floorPos_y - 80, // Bottom-left of the flag
        this.x_pos + 100, floorPos_y - 115) // Bottom-right of the flag);
    }
  }
}

/* --------------------------------------------------
FUNCTION TO TRIGGER FIREWORK
-------------------------------------------------- */
function triggerFireworks() {
  // Start emitters only when flagpole is reached
  emitter1.startEmitter(150, 60);
  emitter2.startEmitter(150, 60);
  emitter3.startEmitter(150, 60);
}

/* --------------------------------------------------
EMITTER FUNCTION FOR PARTICLE SYSTEM
-------------------------------------------------- */
function Particle(pos, velocity, size, colour) {

  this.pos = pos;
  this.velocity = velocity;
  this.size = size;
  this.colour = colour;
  this.age = 0; // Use to track the lifetime 

  this.drawParticle = function () {
    fill(this.colour);
    noStroke();
    ellipse(this.pos.x, this.pos.y, this.size);
  }

  this.updateParticle = function () {
    this.pos = this.pos.add(this.velocity);
    this.age++;
  }
}

function Emitter(xPos, yPos, xSpeed, ySpeed, size, colour) {

  this.pos = createVector(xPos, yPos);
  this.velocity = createVector(xSpeed, ySpeed);
  this.size = size;
  this.colour = colour;
  this.particles = [];
  this.startParticles = 0;
  this.lifetime = 0;

  this.startEmitter = function (startParticles, lifetime) {
    this.startParticles = startParticles;
    this.lifetime = lifetime;

    // Start emitter with initial particles 
    for (let i = 0; i < startParticles; i++) {
      let p = this.createNewParticle();
      this.particles.push(p);

    }
  }

  this.drawAndUpdateParticles = function () {
    let deadParticleCount = 0;

    for (let i = this.particles.length - 1; i >= 0; i--) {
      this.particles[i].drawParticle();
      this.particles[i].updateParticle();

      if (this.particles[i].age > this.lifetime) {
        this.particles.splice(i, 1); // Remove particle if its age exceeds lifetime 
        deadParticleCount++;
      }
    }

    // Add new particles if some have died
    for (let i = 0; i < deadParticleCount; i++) {
      let p = this.createNewParticle();
      this.particles.push(p);
    }
  }

  this.createNewParticle = function () {
    let xPos = random(this.pos.x - 10, this.pos.x + 10);
    let yPos = random(this.pos.y - 10, this.pos.y + 10);
    let pos = createVector(xPos, yPos);

    let xVel = random(-5, 5);
    let yVel = random(-5, 5);
    let velocity = createVector(xVel, yVel);

    let r = random(0, 255);
    let g = random(0, 255);
    let b = random(0, 255);
    let colour = color(r, g, b);

    let p = new Particle(pos, velocity, this.size, colour);
    return p;
  }
}

/* --------------------------------------------------
UI FUNCTIONS
-------------------------------------------------- */
function drawProgressBar() {
  // filled part of the progress bar
  fill(255, 128, 0);
  let fuelWidth = map(fuel, 0, maxFuel, 0, 200); // Map fuel value to bar width (0 to 200 pixels)
  rect(10, 10, fuelWidth, 20, 9); // draw the filled portion of the bar

  // background of the progress bar
  fill(255, 255, 255, 0); // transparent background for the progress bar
  rect(10, 10, 200, 20, 9); // full size of the bar

  // display score
  fill(0);
  textSize(16);
  textFont('Courier New');
  // textStyle (BOLD);
  textAlign(LEFT, TOP);
  text("SCORE:" + game_score, 212, 12);
}

function resetProgressBar() {
  if (isPlummeting == true) {
    fuel = maxFuel;
    game_score = 0;
    drawProgressBar();
  }
  // Trigger game over when fuel is empty
  if (fuel <= 0) {
    lives--;
    if (!gameOver && lives <= 0) {
      gameOver = true;
      drawGameOver();
    }
  }
}

function drawGameOver() {
  if (gameOver) {
    fill(0);
    // textStyle (BOLD); 
    textSize(100);
    if (lives > 0) {
      text("YOU WIN!", 300, height / 2);
    } else {
      text("GAME OVER!", 250, height / 2 - 100);
      textSize(60)
      fill (255);
      text("Press R to Restart", 200, height / 2);

      if (!gameOverPlayed) {
        gameOverSound.play();
        gameOverPlayed = true;
      }
    }
  }
}

function displayLives() {
  if (lives > 0) {
    fill(0);
    textSize(16);
    textFont('Courier New');
    // textStyle (BOLD);
    textAlign(LEFT, TOP);
    text("LIVES:" + lives, 212, 30);;
  }
}

/* --------------------------------------------------
KEY FUNCTIONS
-------------------------------------------------- */
function keyPressed() {
  // if statements to control the animation of the character when keys are pressed.
  if (gameOver) {
    if (key === 'r' || key === 'R') {
      init();
      gameOver = false;
      gameStarted = true;
      lives = 3;
      fuel = maxFuel;
      game_score = 0;
      drawProgressBar();
      gameRestartSound.play();
      gameOverPlayed = false;
    }
    return;
  }

  console.log("keyPressed: " + key);
  console.log("keyPressed: " + keyCode);
  if (keyCode == 37) {
    console.log("left arrow");
    isLeft = true;
  }
  else if (keyCode == 39) {
    console.log("right arrow");
    isRight = true;
  }
  else if (keyCode == 38) {
    if (gameChar_y >= floorPos_y) {
      console.log("up arrow ");
      gameChar_y -= 50;
    }
  }

  if (!gameStarted) {
    gameStarted = true;
  }
  //to change the colour of gameChar when a key is pressed
  if (key == '1') {
    carColour = 'red' //car colour changed to red when key '1' is pressed.
  } else if (key == '2') {
    carColour = 'skyblue' // car colour changed to magenta when key '2' is pressed
  } else if (key == '3') {
    carColour = 'yellow'
  };
}

function keyReleased() {
  // if statements to control the animation of the character when keys are released.
  if (gameOver) {
    return;
  }
  if (keyCode == 37) {
    console.log("left arrow released")
    isLeft = false;
  } else if (keyCode == 39) {
    console.log("right arrow released")
    isRight = false;
  }
}



//last updated 16/02/2025 11:05pm 

//to improve flagpole raising effect (done)
// improve side scrolling effect (done)
// make game char return to starting position (done)

// add you won & game over (DONE)
// extend the length of clouds (make it keep drawing) - DONE
// to fix init () for mountains, clouds and trees (as they kept drawing after each restart) - DONE
// remove firstCollectablegenerated (removed)
// refactor codes for draw stops (done)
// firework (done)

// to reset gameChar after progressbar end (done)
// add in instruction for player (add buttons like restry, start, change car colour) (done)
// add sound (done)
