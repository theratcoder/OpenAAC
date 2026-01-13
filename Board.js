class Board {
    constructor(aspectRatio, grids = null) {
        this.aspectRatio = aspectRatio;

        if (grids) {
            this.grids = grids;
        }
        else {
            this.grids = [];
        }

        this.currentPage = 0;
    }

    nextPage() {
        if (this.currentPage < this.grids.length - 1) {
            return ++this.currentPage;
        }
        else {
            return this.currentPage;
        }
    }

    previousPage() {
        if (this.currentPage > 0) {
            return --this.currentPage;
        }
        else {
            return this.currentPage;
        }
    }

    getCurrentGrid() {
        return this.grids[this.currentPage];
    }

    getCurrentGridHTML() {
        let output = [];
        for (let grid of this.grids[this.currentPage]) {
            for (let row of grid.tiles) {
                for (let tile of row) {
                    if (tile) {
                        let img = tile.image ? `<img src="${tile.image}" alt="${tile.text}">` : "";
                        let text = `<div class="tile-text">${tile.text}</div>`;
                        let tileElement = document.createElement("div");
                        tileElement.className = "tile";
                        tileElement.innerHTML = img + text;
                        tileElement.onclick = function() {
                            Speech.speak(tile.speech);
                        }
                        output.push(tileElement);
                    }
                    else {
                        let emptyTile = document.createElement("div");
                        emptyTile.className = "tile-empty";
                        output.push(emptyTile);
                    }
                }
            }
        }
        return output;
    }

    static loadFromJSON(content) {
        let data = JSON.parse(content);
        return new Board(data.aspectRatio, data.grids)
    }

    exportToJSON() {
        return JSON.stringify({
            aspectRatio: this.aspectRatio,
            grids: this.grids
        });
    }
}