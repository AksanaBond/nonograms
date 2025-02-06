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
let results = JSON.parse(localStorage.getItem("result") || "[]");
localStorage.setItem("result", JSON.stringify(results));
//
// create Html
const main = document.createElement("main");

const heading = document.createElement("h1");
heading.textContent = "Nonograms";
heading.classList.add("header");

const audioClick = document.createElement("audio");
audioClick.setAttribute("src", "assets/cursor-click.mp3");
const audioCross = document.createElement("audio");
audioCross.setAttribute("src", "assets/cross.mp3");
const audioCongratulation = document.createElement("audio");
audioCongratulation.setAttribute("src", "assets/congratulation.mp3");
const audioCancel = document.createElement("audio");
audioCancel.setAttribute("src", "assets/cancel.mp3");


const buttons = document.createElement("div");
buttons.classList.add("buttons");

const buttonTheme = document.createElement("button");
buttonTheme.classList.add("button");
buttonTheme.classList.add("button-theme");

const buttonReset = document.createElement("button");
buttonReset.textContent = "Reset game";
buttonReset.classList.add("button");
buttonReset.classList.add("button-reset");

const buttonSound = document.createElement("button");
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

const buttonScore = document.createElement("button");
buttonScore.classList.add("button");
buttonScore.classList.add("button-score");
buttonScore.textContent = "Score";

const levelsWraper = document.createElement("div");
levelsWraper.classList.add("levels");

const buttonEasy = document.createElement("button");
buttonEasy.classList.add("button");
buttonEasy.classList.add("button-easy");
buttonEasy.textContent = "5x5";
// template buttons
const buttonTemplates = document.createElement("div");
buttonTemplates.classList.add("templates");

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
time.textContent = "00:00";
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
contactFooter.classList.add("footer__contact");
const yearFooter = document.createElement("span");
yearFooter.textContent = "2025";
// modal win
const modalWinWrapper = document.createElement("div");
modalWinWrapper.classList.add("modal-wrapper");
const modalWin = document.createElement("div");
modalWin.classList.add("modal");
const modalcross = document.createElement("div");
modalcross.classList.add("modalcross");
const modalTitle = document.createElement("h2");
modalTitle.textContent = "Great!";
modalTitle.classList.add("modal-title");
const modalText = document.createElement("span");
modalText.textContent = "You have solved the nonogram in ";
modalText.classList.add("modal-title__text");
const modalTextSeconds = document.createElement("span");
modalTextSeconds.textContent = "0";
modalTextSeconds.classList.add("modal-title__number");
const modalTextEnd = document.createElement("span");
modalTextEnd.textContent = " seconds";
modalTextEnd.classList.add("modal-title__text");

// score
const scoreWrapper = document.createElement("div");
scoreWrapper.classList.add("modal-wrapper");
const scoreModal = document.createElement("div");
scoreModal.classList.add("score-modal");
const scoreTitle = document.createElement("h2");
scoreTitle.classList.add("score-modal__title");
scoreTitle.textContent = "Results";
const buttonCross = document.createElement("div");
buttonCross.classList.add("modalcross");
const tableResult = document.createElement("table");
const tableHead = document.createElement("thead");
const tableHeadrow = document.createElement("tr");
const tableHeadcell = document.createElement("th");
tableHeadcell.textContent = "#";
const tableHeadImage = document.createElement("th");
tableHeadImage.textContent = "Image";
const tableHeadLevel = document.createElement("th");
tableHeadLevel.textContent = "level";
const tableHeadTime = document.createElement("th");
tableHeadTime.textContent = "Time";
const tableBody = document.createElement("tbody");
const tableBodyRow = document.createElement("tr");
tableBodyRow.classList.add("table__body__row");
const tableBodyIndex = document.createElement("td");
tableBodyIndex.classList.add("table__body__index");
const tableBodyImage = document.createElement("td");
tableBodyImage.classList.add("table__body__image");
const tableBodyLevel = document.createElement("td");
tableBodyLevel.classList.add("table__body__level");
const tableBodyTime = document.createElement("td");
tableBodyTime.classList.add("table__body__time");

const picture = document.createElement("h2");
picture.classList.add("template_choose");
picture.textContent = "fan";

const solutionRandomWrapper = document.createElement("div");
solutionRandomWrapper.classList.add("wrapper-solution-random");

const buttonSolution = document.createElement("button");
buttonSolution.classList.add("button");
buttonSolution.classList.add("button-solution");
buttonSolution.textContent = "Solution";

const buttonRandom = document.createElement("button");
buttonRandom.classList.add("button");
buttonRandom.classList.add("button-random");
buttonRandom.textContent = "Random Game";

// add elements in HTML
document.body.prepend(footer);
document.body.prepend(main);
main.append(heading);
main.append(audioClick);
main.append(audioCross);
main.append(audioCancel);
main.append(audioCongratulation);
main.append(buttons);
buttons.append(buttonTheme);
buttons.append(buttonSound);
buttons.append(buttonReset);
buttons.append(buttonSave);
buttons.append(buttonContinue);
buttons.append(buttonScore);
main.append(levelsWraper);
levelsWraper.append(buttonEasy);
levelsWraper.append(buttonTemplates);
buttonTemplates.append(buttonTemplate1);
buttonTemplates.append(buttonTemplate2);
buttonTemplates.append(buttonTemplate3);
buttonTemplates.append(buttonTemplate4);
buttonTemplates.append(buttonTemplate5);

main.append(time);
main.append(gridAll);
main.append(picture);
main.append(solutionRandomWrapper);
solutionRandomWrapper.append(buttonRandom);
solutionRandomWrapper.append(buttonSolution);
main.append(modalWinWrapper);
modalWinWrapper.append(modalWin);
modalWin.append(modalcross);
modalWin.append(modalTitle);
modalTitle.append(modalText);
modalTitle.append(modalTextSeconds);
modalTitle.append(modalTextEnd);
gridAll.append(gridBetweenClues);
gridAll.append(gridTopClues);
main.append(scoreWrapper);
scoreWrapper.append(scoreModal);
scoreModal.append(buttonCross);
scoreModal.append(scoreTitle);
scoreModal.append(tableResult);
tableResult.append(tableHead);
tableHead.append(tableHeadrow);
tableHeadrow.append(tableHeadcell);
tableHeadrow.append(tableHeadImage);
tableHeadrow.append(tableHeadLevel);
tableHeadrow.append(tableHeadTime);
tableResult.append(tableBody);
tableBody.append(tableBodyRow);
tableBodyRow.append(tableBodyIndex);
tableBodyRow.append(tableBodyImage);
tableBodyRow.append(tableBodyLevel);
tableBodyRow.append(tableBodyTime);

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
leftClues = getLeftClues(easyLevelObject["fan"]);
topClues = getTopClues(easyLevelObject["fan"]);

function createcluesTop() {
  while (gridTopClues.firstChild) {
    gridTopClues.removeChild(gridTopClues.firstChild);
  }
  for (let i = 0; i < 5; i++) {
    const Clues = document.createElement("div");
    Clues.classList.add("top-clues__column");
    Clues.textContent = topClues[i].join("");
    gridTopClues.append(Clues);
  }
}
createcluesTop();
function createcluesLeft() {
  while (gridLeftClues.firstChild) {
    gridLeftClues.removeChild(gridLeftClues.firstChild);
  }
  for (let i = 0; i < 5; i++) {
    const Clues = document.createElement("div");
    Clues.classList.add("left-clues__row");
    Clues.textContent = leftClues[i].join("  ");
    gridLeftClues.append(Clues);
  }
}
createcluesLeft();
gridAll.append(gridLeftClues);
gridAll.append(gameField);
footer.append(contactFooter);
contactFooter.append(yearFooter);
function gameGrid() {
  for (let i = 0; i < 5; i++) {
    for (let k = 0; k < 5; k++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.setAttribute("data-i", i);
      cell.setAttribute("data-k", k);
      gameField.append(cell);
    }
  }
}
gameGrid();

// choose templates
let template = "fan";
let endGame = false;
buttonTemplates.addEventListener("click", (event) => {
  endGame = false;
  template = event.target.textContent;
  picture.textContent = template;
  leftClues = getLeftClues(easyLevelObject[template]);
  topClues = getTopClues(easyLevelObject[template]);
  createcluesLeft();
  createcluesTop();
  const cellAll = document.querySelectorAll(".cell");
  cellAll.forEach((cel) => {
    cel.classList.remove("paint");
    cel.classList.remove("cross");
  });
  stopTimer();
  time.textContent = "00:00";
  matrix = [
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ];
  console.log(matrix);
});

//
function stopTimer() {
  clearInterval(interval);
  startGame = null;
}
let matrix = [
  [0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0],
];
let startGame = "";
let timerInterval = "";
let interval = "";
gameField.addEventListener("click", (event) => {
  if (endGame) {
    return;
  }
  if (!startGame) {
    startGame = new Date();
    interval = setInterval(updateTimer, 10);
  }


  event.target.classList.remove("cross");
  event.target.classList.toggle("paint");
  // check matrix
  if (event.target.classList.contains("paint")) {
    playAudio(audioClick);
    let i = event.target.getAttribute("data-i");
    let k = event.target.getAttribute("data-k");
    matrix[i][k] = 1;
  } else {
    playAudio(audioCancel);
    let i = event.target.getAttribute("data-i");
    let k = event.target.getAttribute("data-k");
    matrix[i][k] = 0;
  }
  console.log(template);
  checkMatrix(template);
});
gameField.addEventListener("contextmenu", (event) => {
  if (endGame) {
    return;
  }
  if (!startGame) {
    startGame = new Date();
    interval = setInterval(updateTimer, 10);
  }
  event.preventDefault();

  event.target.classList.remove("paint");
  event.target.classList.toggle("cross");

  if (event.target.classList.contains("cross")) {
    playAudio(audioCross);
    let i = event.target.getAttribute("data-i");
    let k = event.target.getAttribute("data-k");
    matrix[i][k] = -1;
  } else {
    playAudio(audioCancel);
    let i = event.target.getAttribute("data-i");
    let k = event.target.getAttribute("data-k");
    matrix[i][k] = 0;
  }
});
// Timer
function updateTimer() {
  if (!startGame) return;
  let timeNow = new Date();
  let gameTime = Math.floor((timeNow - startGame) / 1000);
  const min = Math.floor(gameTime / 60);
  const second = Math.floor(gameTime % 60);
  timerInterval = `${min < 10 ? "0" : ""}${min}:${
    second < 10 ? "0" : ""
  }${second}`;
  time.textContent = timerInterval;

  modalTextSeconds.textContent = gameTime;
}
// audio
function playAudio(audio) {
  audio.play();
}
buttonSound.addEventListener("click", () => {
  const audioAll = document.querySelectorAll("audio");
  audioAll.forEach((audio) => {
    audio.muted = !audio.muted;
  });
  buttonSound.classList.toggle("muted");
});
// checkMatrix
function checkMatrix(template) {
  for (let i = 0; i < matrix.length; i++) {
    for (let k = 0; k < matrix[i].length; k++) {
      const value = matrix[i][k] === -1 ? 0 : matrix[i][k];
      if (value !== easyLevelObject[template][i][k]) {
        return;
      }
    }
  }
  congratulation();
  stopTimer();
  endGame = true;
  const newScore = {
    image: template,
    level: "easy",
    time: time.textContent,
  };
  results.push(newScore);
  results = results.sort((a, b) => a.time?.localeCompare(b.time));
  results = results.slice(0, 5);
  localStorage.setItem("result", JSON.stringify(results));

}
function congratulation() {
  playAudio(audioCongratulation);
  modalWinWrapper.classList.add("open");
  modalWin.classList.add("open");
  document.body.classList.add("open");

  // modal congratulation
}
modalcross.addEventListener("click", () => {
  modalWinWrapper.classList.remove("open");
  modalWin.classList.remove("open");
  document.body.classList.remove("open");
});
// reset game
buttonReset.addEventListener("click", () => {
  const cellAll = document.querySelectorAll(".cell");
  cellAll.forEach((cell) => {
    cell.classList.remove("paint");
    cell.classList.remove("cross");
  });
  endGame = false;
  stopTimer();
  time.textContent = "00:00";
  matrix = [
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ];
});
//
buttonTheme.addEventListener("click", () => {
  buttonTheme.classList.toggle("dark");
  document.body.classList.toggle("dark-theme");
  const buttonsAll = document.querySelectorAll("button");
  buttonsAll.forEach((button) => {
    button.classList.toggle("darktheme");
  });
  const cellAll = document.querySelectorAll(".cell");
  cellAll.forEach((cell) => {
    cell.classList.toggle("white-cell");
  });
  gridTopClues.classList.toggle("cluesgrey");
  gridLeftClues.classList.toggle("cluesgrey");
  gridBetweenClues.classList.toggle("cluesgrey");
});
// score
buttonScore.addEventListener("click", () => {
  scoreWrapper.classList.toggle("open");
  tableResult.classList.toggle("open");
  Score();
});
buttonCross.addEventListener("click", () => {
  scoreWrapper.classList.remove("open");
  tableResult.classList.remove("open");
});
// Score
function Score() {
  while (tableBody.childElementCount > 1) {
    tableBody.removeChild(tableBody.childNodes[1]);
  }
  for (let i = 0; i < results.length - 1; i++) {
    tableBody.innerHTML += tableBodyRow.outerHTML;
  }
  const gameIndex = document.querySelectorAll(".table__body__index");
  gameIndex.forEach((element, index) => {
    element.innerHTML = index + 1;
  });
  const imageResult = document.querySelectorAll(".table__body__image");
  imageResult.forEach((element, index) => {
    element.innerHTML = results[index].image;
  });
  const LevelResult = document.querySelectorAll(".table__body__level");
  LevelResult.forEach((element, index) => {
    element.innerHTML = results[index].level;
  });
  const timeResult = document.querySelectorAll(".table__body__time");
  timeResult.forEach((element, index) => {
    element.innerHTML = results[index].time;
  });
}
// save Game
buttonSave.addEventListener("click", () => {
  if (endGame) return;
  let timeNow = new Date();
  let gameTime = timeNow - startGame;
  const gameSave = {
    matrix: matrix,
    template: template,
    gameTime: gameTime,
  };
  const json = JSON.stringify(gameSave);
  localStorage.setItem("save", json);
});
buttonContinue.addEventListener("click", () => {
  const json = localStorage.getItem("save");
  if (!json) {
    return;
  }
  const gameSave = JSON.parse(json);
  endGame = false;
  template = gameSave.template;
  matrix = gameSave.matrix;
  console.log(new Date());
  console.log(new Date().getTime());
  const currentDate = new Date();
  currentDate.setMilliseconds(
    currentDate.getMilliseconds() - gameSave.gameTime
  );
  startGame = currentDate;
  picture.textContent = template;
  leftClues = getLeftClues(easyLevelObject[template]);
  topClues = getTopClues(easyLevelObject[template]);
  createcluesLeft();
  createcluesTop();
  const cellAll = document.querySelectorAll(".cell");
  cellAll.forEach((cel) => {
    const i = cel.getAttribute("data-i");
    const k = cel.getAttribute("data-k");
    cel.classList.remove("paint");
    cel.classList.remove("cross");
    if (matrix[i][k] == 1) {
      cel.classList.add("paint");
    }
    if (matrix[i][k] == -1) {
      cel.classList.add("cross");
    }
  });
  time.textContent = "00:00";
  clearInterval(interval);
  interval = setInterval(updateTimer, 10);
});
buttonSolution.addEventListener("click", () => {
  const cellAll = document.querySelectorAll(".cell");
  cellAll.forEach((cel) => {
    const i = cel.getAttribute("data-i");
    const k = cel.getAttribute("data-k");
    cel.classList.remove("paint");
    cel.classList.remove("cross");
    if (easyLevelObject[template][i][k] == 1) {
      cel.classList.add("paint");
    }
  });
  stopTimer();
  endGame = true;
});
buttonRandom.addEventListener("click", () => {
  endGame = false;
  const randomIndex = Math.floor(Math.random() * 5);
  template = Object.keys(easyLevelObject)[randomIndex];
  picture.textContent = template;
  leftClues = getLeftClues(easyLevelObject[template]);
  topClues = getTopClues(easyLevelObject[template]);
  createcluesLeft();
  createcluesTop();
  const cellAll = document.querySelectorAll(".cell");
  cellAll.forEach((cel) => {
    cel.classList.remove("paint");
    cel.classList.remove("cross");
  });
  stopTimer();
  time.textContent = "00:00";
});
