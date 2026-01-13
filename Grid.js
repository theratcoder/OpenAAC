class Grid {
    constructor(cols, rows, tiles = null) {
        this.cols = cols;
        this.rows = rows;

        if (tiles) {
            this.tiles = tiles;
        }
        else {
            this.tiles = [];
            for (let r = 0; r < rows; r++) {
                let row = [];
                for (let c = 0; c < cols; c++) {
                    row.push(null);
                }
                this.tiles.push(row);
            }
        }
    }
}