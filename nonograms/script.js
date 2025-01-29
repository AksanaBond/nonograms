//
const easyLevelObject = {
    fan: [
      [0, 1, 0, 0, 0],
      [0, 1, 0, 1, 1],
      [0, 0, 1, 0, 0],
      [1, 1, 0, 1, 0],
      [0, 0, 0, 1, 0],
    ],
    dinosaur: [
      [0, 0, 0, 1, 1],
      [0, 0, 0, 1, 0],
      [0, 1, 1, 1, 0],
      [0, 1, 1, 1, 0],
      [1, 1, 0, 1, 0],
    ],
    chicken: [
      [0, 1, 0, 0, 0],
      [1, 1, 0, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0],
    ],
    camel: [
      [0, 1, 0, 0, 0],
      [1, 1, 1, 0, 1],
      [1, 1, 1, 1, 0],
      [1, 0, 1, 0, 0],
      [1, 0, 1, 0, 0],
    ],
    heart: [
      [0, 1, 0, 1, 0],
      [1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0],
    ],
  };
  //
// create Html
const main = document.createElement("main");

const heading = document.createElement("h1");
heading.textContent = "Nonograms";
heading.classList.add("header");

const buttons = document.createElement("div");
buttons.classList.add("buttons");

const buttonStart = document.createElement("button");
buttonStart.textContent = "Start game";
buttonStart.classList.add("button");
buttonStart.classList.add("button-start");

const buttonReset = document.createElement("button");
buttonReset.textContent = "Reset game";
buttonReset.classList.add("button");
buttonReset.classList.add("button-reset");

const buttonSound = document.createElement("button");
buttonSound.textContent = "Sound";
buttonSound.classList.add("button");
buttonSound.classList.add("button-sound");

const buttonSave = document.createElement("button");
buttonSave.textContent = "Save game";
buttonSave.classList.add("button");
buttonSave.classList.add("button-save");

const buttonContinue = document.createElement("button");
buttonContinue.textContent = "Continue last game";
buttonContinue.classList.add("button");
buttonContinue.classList.add("button-continue");

const levelsWraper = document.createElement("div");
levelsWraper.classList.add("levels");

const buttonEasy = document.createElement("button");
buttonEasy.classList.add("button");
buttonEasy.classList.add("button-easy");
buttonEasy.textContent = "5x5";
// template buttons
const buttonTemplate1 = document.createElement("button");
buttonTemplate1.classList.add("button-template");
buttonTemplate1.textContent = "fan";

const buttonTemplate2 = document.createElement("button");
buttonTemplate2.classList.add("button-template");
buttonTemplate2.textContent = "dinosaur";

const buttonTemplate3 = document.createElement("button");
buttonTemplate3.classList.add("button-template");
buttonTemplate3.textContent = "heart";

const buttonTemplate4 = document.createElement("button");
buttonTemplate4.classList.add("button-template");
buttonTemplate4.textContent = "chicken";

const buttonTemplate5 = document.createElement("button");
buttonTemplate5.classList.add("button-template");
buttonTemplate5.textContent = "camel";

const time = document.createElement("div");
time.textContent = "XX:XX";
time.classList.add("duration");
// grid
const gridAll = document.createElement("div");
gridAll.classList.add("grid");
const gridBetweenClues = document.createElement("div");
gridBetweenClues.classList.add("between-clues");
const gridTopClues = document.createElement("div");
gridTopClues.classList.add("top-clues");

const gridLeftClues = document.createElement("div");
gridLeftClues.classList.add("left-clues");
const gameField = document.createElement("div");
gameField.classList.add("game-field");
// footer
const footer = document.createElement("footer");
footer.classList.add("footer");
const contactFooter = document.createElement("h3");
contactFooter.textContent = "Aksanabond";
const yearFooter = document.createElement("span");
yearFooter.textContent = "2025";

// add elements in HTML
document.body.prepend(footer);
document.body.prepend(main);
main.append(heading);
main.append(buttons);
buttons.append(buttonStart);
buttons.append(buttonReset);
buttons.append(buttonSound);
buttons.append(buttonSave);
buttons.append(buttonContinue);
main.append(levelsWraper);
levelsWraper.append(buttonEasy);
levelsWraper.append(buttonTemplate1);
levelsWraper.append(buttonTemplate2);
levelsWraper.append(buttonTemplate3);
levelsWraper.append(buttonTemplate4);
levelsWraper.append(buttonTemplate5);

main.append(time);
main.append(gridAll);
gridAll.append(gridBetweenClues);
gridAll.append(gridTopClues);

// Clues
let leftClues = [];
function getLeftClues(arr) {
  leftClues = [];
  for (let i = 0; i < arr.length; i++) {
    let sum = 0;
    let leftrow = [];
    for (let k = 0; k < arr[i].length; k++) {
      if (arr[i][k] === 1) {
        sum += 1;
      } else if (sum > 0) {
        leftrow.push(sum);
        sum = 0;
      }
    }
    if (sum > 0) {
      leftrow.push(sum);
    }
    leftClues.push(leftrow);
  }
  return leftClues;
}
let topClues = [];
function getTopClues(arr) {
  topClues = [];
  for (let i = 0; i < arr[0].length; i++) {
    let sum = 0;
    let topColumn = [];
    for (let k = 0; k < arr.length; k++) {
      if (arr[k][i] === 1) {
        sum += 1;
      } else if (sum > 0) {
        topColumn.push(sum);
        sum = 0;
      }
    }
    if (sum > 0) {
      topColumn.push(sum);
    }
    topClues.push(topColumn);
  }
  return topClues;
}
leftClues = getLeftClues(easyLevelObject['fan']);
topClues = getTopClues(easyLevelObject['fan']);


function cluesTop() {
  for (let i = 0; i < 5; i++) {
    const Clues = document.createElement("div");
    Clues.classList.add("top-clues__column");
    Clues.textContent = topClues[i].join('');
    gridTopClues.append(Clues);
  }
}
cluesTop();
function cluesLeft() {
  for (let i = 0; i < 5; i++) {
    const Clues = document.createElement("div");
    Clues.classList.add("left-clues__row");
    Clues.textContent = leftClues[i].join('  ');
    gridLeftClues.append(Clues);
  }
}
cluesLeft();
gridAll.append(gridLeftClues);
gridAll.append(gameField);
footer.append(contactFooter);
contactFooter.append(yearFooter);
function gameGrid() {
  for (let i = 0; i < 25; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    gameField.append(cell);
  }
}
gameGrid();


