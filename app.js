const SCREENS = ["board-view", "settings-view", "board-editor", "board-selector"];

function setView(name) {
    for (let screen of SCREENS) {
        if (screen == name) {
            document.querySelector(`#${screen}`).hidden = false;
        }
        else {
            document.querySelector(`#${screen}`).hidden = true;
        }
    }
}

function displayGrid(board, boardElement) {
    boardElement.innerHTML = "";
    for (let tile of board.getCurrentGridHTML()) {
        boardElement.insertAdjacentElement("beforeend", tile);
    }
}

function setBoardStyle(board, boardElement) {
    boardElement.style.aspectRatio = `${board.aspectRatio.x} / ${board.aspectRatio.y}`;
    boardElement.style.width = `min(100vw, calc(100vh * (${board.aspectRatio.x} / ${board.aspectRatio.y})))`;

    const currentGrid = board.getCurrentGrid();
    boardElement.style.gridTemplateColumns = `repeat(${currentGrid.cols}, 1fr)`;
    boardElement.style.gridTemplateRows = `repeat(${currentGrid.rows}, 1fr)`;
}

window.onload = () => {
    const boardElement = document.querySelector("#board");
    const grids = [[
        [
            new Tile("Hello", "Hello", "file", "icons/icon-192.png"), new Tile("World", "World", null, null)
        ],
        [
            new Tile("Another", "Another", null, null), new Tile("Page", "Page", null, null)
        ]
    ]];
    const board = new Board({x: 4, y: 3}, grids);

    displayGrid(board, boardElement);
}