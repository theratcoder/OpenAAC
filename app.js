const rows = 3;
const cols = 6;

const tiles = [
    {
        text: "Hello",
        row: 0,
        col: 0,
    },
    {
        text: "World",
        row: 1,
        col: 4,
    }
]

function createGrid(tiles) {
    const grid = Array.from({ length: rows }, () =>
        Array.from({ length: cols }, () => null)
    );

    tiles.forEach(tile => {
        grid[tile.row][tile.col] = tile.text;
    });
    
    return grid;
}

window.onload = () => {
    
}