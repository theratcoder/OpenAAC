class Symbol {
    constructor(ID, keywords, categories, POS) {
        this.ID = ID;
        this.keywords = keywords;
        this.categories = categories;
        this.POS = POS;
    }

    static async fetchSymbolByID(id) {
        let symbol;
        try {
            symbol  = await Storage.getSymbolByID(id);
        }
        catch {
            const response = await fetch(
                `https://static.arasaac.org/pictograms/${id}/${id}_300.png`
            );
            symbol = URL.createObjectURL(response.blob());
        }
        return symbol;
    }
}