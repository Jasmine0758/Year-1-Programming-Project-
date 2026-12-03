function drawGameCharIsLeftAndIsFalling() {
	// Headlights 
	fill(255, 165, 0);
	ellipse(gameChar_x - 35, gameChar_y - carHeight / 2 - 10, carWidth / 8, carHeight / 4);

	// car roof 
	fill(carColour);
	rect(gameChar_x - 16, gameChar_y - carHeight - 20, carWidth / 1.5, carHeight, 7);

	// car body 

	rect(gameChar_x - carWidth / 2.5, gameChar_y - carHeight + 5, carWidth, carHeight - 20, 7);

	//wheels 
	fill(0);
	ellipse(gameChar_x - 20, gameChar_y - 5, carWidth / 3.5, carHeight / 3);
	ellipse(gameChar_x + 35, gameChar_y - 5, carWidth / 3.5, carHeight / 3);
	// wheel rings 
	fill(255);
	ellipse(gameChar_x - 20, gameChar_y - 5, carWidth / 6, carHeight / 5);
	ellipse(gameChar_x + 35, gameChar_y - 5, carWidth / 6, carHeight / 5);

	// windows 
	//front window 
	fill(224, 224, 224);
	rect(gameChar_x - 12, gameChar_y - carHeight - 15, carWidth / 3.5, carHeight / 3, 3);
	//back window 
	fill(224, 224, 224);
	rect(gameChar_x + 16, gameChar_y - carHeight - 15, carWidth / 4, carHeight / 3, 3);
	//left eye
	fill(0);
	ellipse(gameChar_x - carWidth / 2 + 40, gameChar_y - carHeight - 5, 8, 8);
	fill(255);
	ellipse(gameChar_x - carWidth / 2 + 42, gameChar_y - carHeight - 6, 5, 5);

	// anchor point
	fill(225, 0, 0);
	noStroke();
	ellipse(gameChar_x, gameChar_y, 10, 10);

	drawGamCharAnchorPoint();
}

function drawGameCharIsRightAndIsFalling() {

	// Headlights 
	fill(255, 165, 0);
	ellipse(gameChar_x + 35, gameChar_y - carHeight / 2 - 10, carWidth / 8, carHeight / 4);

	// car roof 
	fill(carColour);
	rect(gameChar_x - carWidth / 2.1, gameChar_y - carHeight - 20, carWidth / 1.5, carHeight, 7);

	// car body 
	rect(gameChar_x - carWidth / 2 - 8, gameChar_y - carHeight + 5, carWidth, carHeight - 20, 7);

	//wheels 
	fill(0);
	// left 
	ellipse(gameChar_x - 35, gameChar_y - 5, carWidth / 3.5, carHeight / 3);
	ellipse(gameChar_x + 20, gameChar_y - 5, carWidth / 3.5, carHeight / 3);
	// wheel rings 
	fill(255);
	ellipse(gameChar_x - 35, gameChar_y - 5, carWidth / 6, carHeight / 5);
	ellipse(gameChar_x + 20, gameChar_y - 5, carWidth / 6, carHeight / 5);

	// windows 
	//front window 
	fill(224, 224, 224);
	rect(gameChar_x - 38, gameChar_y - carHeight - 15, carWidth / 3.5, carHeight / 3, 3);
	//back window 
	fill(224, 224, 224);
	rect(gameChar_x - 10, gameChar_y - carHeight - 15, carWidth / 4, carHeight / 3, 3);

	//right eye 
	fill(0);
	ellipse(gameChar_x + carWidth / 2 - 40, gameChar_y - carHeight - 5, 8, 8);
	fill(255);
	ellipse(gameChar_x + carWidth / 2 - 42, gameChar_y - carHeight - 6, 5, 5)

	// anchor point
	fill(225, 0, 0);
	noStroke();
	ellipse(gameChar_x, gameChar_y, 10, 10);

	drawGamCharAnchorPoint();
}

function drawGameCharIsLeft() {
	// Headlights 
	fill(255, 165, 0);
	ellipse(gameChar_x - 35, gameChar_y - carHeight / 2, carWidth / 8, carHeight / 4);

	// car roof 
	fill(carColour);
	noStroke();
	rect(gameChar_x - 16, gameChar_y - carHeight - 10, carWidth / 1.5, carHeight, 7);

	// car body 
	rect(gameChar_x - carWidth / 2.5, gameChar_y - carHeight + 15, carWidth, carHeight - 20, 7);

	//wheels 
	fill(0);
	ellipse(gameChar_x - 20, gameChar_y - 5, carWidth / 3.5, carHeight / 3);
	ellipse(gameChar_x + 35, gameChar_y - 5, carWidth / 3.5, carHeight / 3);
	// wheel rings 
	fill(255);
	ellipse(gameChar_x - 20, gameChar_y - 5, carWidth / 6, carHeight / 5);
	ellipse(gameChar_x + 35, gameChar_y - 5, carWidth / 6, carHeight / 5);

	// windows 
	//front window 
	fill(224, 224, 224);
	rect(gameChar_x - 12, gameChar_y - carHeight - 5, carWidth / 3.5, carHeight / 3, 3);
	//back window 
	fill(224, 224, 224);
	rect(gameChar_x + 16, gameChar_y - carHeight - 5, carWidth / 4, carHeight / 3, 3);

	//left eye
	fill(0);
	ellipse(gameChar_x - carWidth / 2 + 40, gameChar_y - carHeight + 5, 8, 8);
	fill(255);
	ellipse(gameChar_x - carWidth / 2 + 42, gameChar_y - carHeight + 4, 5, 5);

	// anchor point
	fill(225, 0, 0);
	noStroke();
	ellipse(gameChar_x, gameChar_y, 10, 10);

	drawGamCharAnchorPoint();
}

function drawGameCharIsRight() {

	// Headlights 
	fill(255, 165, 0);
	ellipse(gameChar_x + 35, gameChar_y - carHeight / 2, carWidth / 8, carHeight / 4);

	// car roof 
	fill(carColour);
	rect(gameChar_x - carWidth / 2.1, gameChar_y - carHeight - 10, carWidth / 1.5, carHeight, 7);

	// car body 
	rect(gameChar_x - carWidth / 2 - 8, gameChar_y - carHeight + 15, carWidth, carHeight - 20, 7);

	//wheels 
	fill(0);
	// left 
	ellipse(gameChar_x - 35, gameChar_y - 5, carWidth / 3.5, carHeight / 3);
	ellipse(gameChar_x + 20, gameChar_y - 5, carWidth / 3.5, carHeight / 3);
	// wheel rings 
	fill(255);
	ellipse(gameChar_x - 35, gameChar_y - 5, carWidth / 6, carHeight / 5);
	ellipse(gameChar_x + 20, gameChar_y - 5, carWidth / 6, carHeight / 5);

	// windows 
	//front window 
	fill(224, 224, 224);
	rect(gameChar_x - 38, gameChar_y - carHeight - 5, carWidth / 3.5, carHeight / 3, 3);
	//back window 
	fill(224, 224, 224);
	rect(gameChar_x - 10, gameChar_y - carHeight - 5, carWidth / 4, carHeight / 3, 3);
	//right eye 
	fill(0);
	ellipse(gameChar_x + carWidth / 2 - 40, gameChar_y - carHeight + 5, 8, 8);
	fill(255);
	ellipse(gameChar_x + carWidth / 2 - 42, gameChar_y - carHeight + 4, 5, 5)

	// anchor point
	fill(225, 0, 0);
	noStroke();
	ellipse(gameChar_x, gameChar_y, 10, 10);

	drawGamCharAnchorPoint();
}

function drawGameCharIsFallingOrIsPlummeting() {

	// Left wheel
	fill(32, 32, 32);
	ellipse(gameChar_x - carWidth / 2 + 15, gameChar_y - 20, 15, 20);

	// Right wheel
	fill(32, 32, 32);
	ellipse(gameChar_x + carWidth / 2 - 15, gameChar_y - 20, 15, 20);

	// Car body
	fill(carColour);
	rect(gameChar_x - carWidth / 2, gameChar_y - carHeight, carWidth, carHeight - 20, 10);
	//mouth
	fill(255, 204, 204);
	rect(gameChar_x - carWidth / 4, gameChar_y - carHeight + 10, carWidth / 2, carHeight - 35, 5);

	// Car roof
	fill(carColour);
	rect(gameChar_x - carWidth / 2 + 20, gameChar_y - carHeight - 20, carWidth - 40, carHeight / 2, 5);

	// Headlights
	fill(255, 165, 0);
	ellipse(gameChar_x - carWidth / 2 + 10, gameChar_y - carHeight + 10, 15, 15);  // Right headlight
	ellipse(gameChar_x + carWidth / 2 - 10, gameChar_y - carHeight + 10, 15, 15); // Left headlight

	// Car windscreen
	fill(224, 224, 224);
	// Back window
	rect(gameChar_x - carWidth / 2 + 25, gameChar_y - carHeight - 15, carWidth - 50, carHeight / 3, 5);
	//left eye
	fill(0);
	ellipse(gameChar_x - carWidth / 2 + 35, gameChar_y - carHeight - 5, 8, 8);
	fill(255);
	ellipse(gameChar_x - carWidth / 2 + 37, gameChar_y - carHeight - 6, 5, 5);
	//right eye 
	fill(0);
	ellipse(gameChar_x + carWidth / 2 - 35, gameChar_y - carHeight - 5, 8, 8);
	fill(255);
	ellipse(gameChar_x + carWidth / 2 - 33, gameChar_y - carHeight - 6, 5, 5)

	// Anchor point 
	fill(225, 0, 0);
	noStroke();
	ellipse(gameChar_x, gameChar_y, 10, 10);

	drawGamCharAnchorPoint();
}

function drawGameCharStandingFront() {
	// left wheel
	fill(32, 32, 32);
	ellipse(gameChar_x - carWidth / 2 + 15, gameChar_y - 5, 15, 20);

	// right wheel
	fill(32, 32, 32);
	ellipse(gameChar_x + carWidth / 2 - 15, gameChar_y - 5, 15, 20);

	// Car body
	fill(carColour);
	rect(gameChar_x - carWidth / 2, gameChar_y - carHeight + 20, carWidth, carHeight - 20, 10);
	//mouth 
	fill(255, 204, 204);
	rect(gameChar_x - carWidth / 4, gameChar_y - carHeight + 30, carWidth / 2, carHeight - 35, 5)

	// Car roof
	fill(carColour);
	rect(gameChar_x - carWidth / 2 + 20, gameChar_y - carHeight, carWidth - 40, carHeight / 2, 5);

	// Headlights
	fill(255, 165, 0);
	ellipse(gameChar_x - carWidth / 2 + 10, gameChar_y - carHeight + 30, 15, 15);  // Right headlight
	ellipse(gameChar_x + carWidth / 2 - 10, gameChar_y - carHeight + 30, 15, 15); // Left headlight

	// Car windscreen
	fill(224, 224, 224);
	// windscreen
	rect(gameChar_x - carWidth / 2 + 25, gameChar_y - carHeight + 5, carWidth - 50, carHeight / 3, 5);
	//left eye
	fill(0);
	ellipse(gameChar_x - carWidth / 2 + 35, gameChar_y - carHeight + 15, 8, 8);
	fill(255);
	ellipse(gameChar_x - carWidth / 2 + 37, gameChar_y - carHeight + 14, 5, 5);
	//right eye 
	fill(0);
	ellipse(gameChar_x + carWidth / 2 - 35, gameChar_y - carHeight + 15, 8, 8);
	fill(255);
	ellipse(gameChar_x + carWidth / 2 - 33, gameChar_y - carHeight + 14, 5, 5)

	// Anchor point 
	fill(225, 0, 0);
	noStroke();
	ellipse(gameChar_x, gameChar_y, 10, 10);

	drawGamCharAnchorPoint();
}

function drawGamCharAnchorPoint() {
	fill(255, 0, 0);
	ellipse(gameChar_x, gameChar_y, 10, 10);
}