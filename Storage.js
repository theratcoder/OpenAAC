class Storage {
    static async openDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open("openaac", 1);

            request.onupgradeneeded = () => {
                const db = request.result;
                db.createObjectStore("boards", { keyPath: "id" });
                db.createObjectStore("symbols", { keyPath: "id" });
            };

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    static async getSymbolByID(id) {
        const db = await this.openDB();
        const ta = db.transaction("symbols", "readonly");
        const store = ta.objectStore("symbols");

        return new Promise(resolve => {
            const req = store.get(id);
            req.onsuccess = () => resolve(URL.createObjectURL(req.result.blob));
            req.onerror = () => reject(req.error);
        });
    }

    static async getBoardByID(id) {
        const db = await this.openDB();
        const ta = db.transaction("boards", "readonly");
        const store = ta.objectStore("boards");

        return new Promise(resolve => {
            const req = store.get(id);
            req.onsuccess = () => resolve(req.result);
        });
    }
}