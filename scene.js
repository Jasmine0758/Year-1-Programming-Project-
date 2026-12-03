let spacing = 100;
let treeCount = 500;
let mountainCount = 500;
let cloudCount = 10;
let restStopCount = 5;

function setupScene() {

    clouds = [];
    let lastCloud_X = -50; // start the first cloud off screen to the left 
    for (let i = 0; i < cloudCount; i++) {
        let cloud = createCloud(lastCloud_X);
        clouds.push(cloud);
        lastCloud_X = cloud.pos_x + random(200, 300);
    }

    mountains = [];
    let lastMountain_X = 0;
    for (let i = 0; i < mountainCount; i++) {
        let mountain = createMountain(lastMountain_X)
        mountains.push(mountain);
        lastMountain_X = mountain.pos_x + spacing + random(100, 400);
    }

    trees = [];
    let lastTree_X = 0; // start position of the first tree 
    for (let i = 0; i < treeCount; i++) {
        let tree = createTree(lastTree_X)
        trees.push(tree);
        lastTree_X = tree.pos_x + spacing + random(-100, 200); // Update position for the next tree
    }

    restStops = [];
    let lastRestStop_X = 0;
    for (let i = 0; i < restStopCount; i++) {
        let restStop = createrestStop(lastRestStop_X)
        restStops.push(restStop);
        lastRestStop_X = restStop.stop_X + random(400, 800); // Update position for the next tree
    }
}

function createrestStop(lastStopX) {
    let stop_X = lastStopX + random(400, 800);
    let stop_Y = 333;
    let size = 180

    let restStop = new RestStop(stop_X, stop_Y, size);
    return restStop;
}

function createCloud(lastPosX) {

    let pos_x = lastPosX + random(200, 300);
    let pos_y = random(50, 200);
    let size = random(50, 80);

    let cloud = new Cloud(pos_x, pos_y, size);
    return cloud;
}

function createMountain(lastPosX) {

    let pos_x = lastPosX;
    let pos_y = floorPos_y;
    let mountainWidth = random(300, 400);
    let mountainHeight = random(380, 500);

    let mountain = new Mountain(pos_x, pos_y, mountainWidth, mountainHeight);
    return mountain;
}

function createTree(lastPosX) {

    let pos_x = lastPosX; // position of next tree after the previous one 
    let pos_y = floorPos_y; // Y position of tree
    let trunkHeight = random(100, 130);       // Trunk height
    let trunkWidth = 15;                 // Fixed trunk width
    let leavesSize = random(50, 120);         // randomize leave size 
    let trunkColour = color(160, 82, 45); // Brown trunk
    let leavesColour = color(random(100, 250), random(150, 200), random(100, 120)); // Random green shades for leaves

    let tree = new Tree(pos_x, pos_y, trunkHeight, trunkWidth, leavesSize, trunkColour, leavesColour);
    return tree;
}

function Cloud(pos_x, pos_y, size) {

    this.pos_x = pos_x;
    this.pos_y = pos_y;
    this.size = size;

    this.draw = function () {

        noStroke();
        fill(255);
        noStroke();
        ellipse(this.pos_x, this.pos_y, 80, 70);
        ellipse(this.pos_x - 30, this.pos_y, 75, 60);
        ellipse(this.pos_x - 60, this.pos_y + 5, 50, 40);
        ellipse(this.pos_x + 40, this.pos_y, 65, 45);
    }

    this.move = function () {
        this.pos_x += 1.5;
    }
}

// Clouds
function animateClouds() {
    for (let i = 0; i < clouds.length; i++) {
        let cloud = clouds[i];
        cloud.move();
    }
}

function drawClouds() {
    for (let i = 0; i < clouds.length; i++) {
        let cloud = clouds[i];
        cloud.draw();
    }
}

function Tree(pos_x, pos_y, trunkHeight, trunkWidth, leavesSize, trunkColour, leavesColour) {

    this.pos_x = pos_x;
    this.pos_y = pos_y;
    this.trunkHeight = trunkHeight;
    this.trunkWidth = trunkWidth;
    this.leavesSize = leavesSize;
    this.trunkColour = trunkColour;
    this.leavesColour = leavesColour;

    this.draw = function () {

        fill(this.trunkColour);
        noStroke();
        ellipse(
            this.pos_x,
            floorPos_y - this.trunkHeight / 2,
            this.trunkWidth,
            this.trunkHeight);

        //leaves
        fill(this.leavesColour);
        noStroke();
        ellipse(
            this.pos_x,
            floorPos_y - this.trunkHeight,
            this.trunkHeight,
            this.trunkHeight);
    }
}

function drawTrees() {
    for (let i = 0; i < trees.length; i++) {
        let tree = trees[i];
        tree.draw();
    }
}

function Mountain(pos_x, pos_y, mountainWidth, mountainHeight) {

    this.pos_x = pos_x;
    this.pos_y = pos_y;
    this.mountainWidth = mountainWidth;
    this.mountainHeight = mountainHeight;

    this.draw = function () {

        // The big mountain behind
        fill(0, 153, 76);
        stroke(0);
        strokeWeight(1);
        quad(
            // Starting point at the base
            this.pos_x, this.pos_y,
            // Left slope
            this.pos_x + this.mountainWidth * 0.03, this.pos_y - this.mountainHeight * 0.4,
            // Peak
            this.pos_x + this.mountainWidth * 0.4, this.pos_y - this.mountainHeight * 0.6,
            // Right base
            this.pos_x + this.mountainWidth, this.pos_y
        );

        // Left part of the mountain (first triangle)
        fill(0, 102, 51);
        stroke(0);
        strokeWeight(1);
        triangle(
            this.pos_x - this.pos_y * 0.3, this.pos_y,
            this.pos_x - this.mountainWidth * 0.02, this.pos_y - this.mountainHeight * 0.3,
            this.pos_x + this.mountainWidth * 0.45, this.pos_y
        );

        // Right part of the mountain (second triangle)
        fill(0, 102, 51);
        stroke(0);
        strokeWeight(1);
        triangle(
            this.pos_x + this.mountainWidth * 0.25, this.pos_y,
            this.pos_x + this.mountainWidth * 0.7, this.pos_y - this.mountainHeight * 0.4,
            this.pos_x + this.mountainWidth * 1.2, this.pos_y
        );
    }
}

function drawMountains() {
    for (let i = 0; i < mountains.length; i++) {
        let mountain = mountains[i];
        mountain.draw();
    }
}

// Draw the road
function drawGround() {
    noStroke();
    fill(160, 160, 160);
    rect(0, floorPos_y, width, height - floorPos_y);
}

function RestStop(stop_X, stop_Y, size) {

    this.stop_X = stop_X;
    this.stop_Y = stop_Y;
    this.size = size;

    this.draw = function () {

        stroke(0);
        strokeWeight(1);
        fill(25, 25, 112);
        rect(this.stop_X, this.stop_Y - 50, this.size, this.size - 30);

        //window
        fill(225, 225, 225, 150);
        rect(this.stop_X + 10, this.stop_Y, this.size / 2, this.size / 2 + 10);

        //counter
        fill(192, 192, 192);
        rect(this.stop_X + 10, this.stop_Y + 55, this.size / 2 - 10, this.size / 4);

        //door
        fill(153, 76, 0);
        rect(this.stop_X + 110, this.stop_Y, this.size / 3, this.size / 2 + 10);
        //glass on the door
        fill(225, 225, 225, 150);
        rect(this.stop_X + 115, this.stop_Y + 10, this.size / 4 + 5, this.size / 4 + 5);

        //anchor point for rest stop
        fill(255, 0, 0);
        noStroke();
        ellipse(this.stop_X + this.size / 2, this.stop_Y - 50 + this.size / 2, 10, 10);

    }
}

function drawrestStops() {
    for (let i = 0; i < restStops.length; i++) {
        let restStop = restStops[i];
        restStop.draw();
    }
}

// noStroke();
// fill(255);
// text("mountain", 500, 256);


//last updated 9 Dec 11.46pm






