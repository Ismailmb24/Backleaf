export class Repository {
    constructor(storageKey) {
        this.storageKey = storageKey;
    } 

    async load() {
        try {
            const data = JSON.parse(localStorage.getItem(this.storageKey));
            return data?.length ? data : null;
        } catch {
            return null;
        }
    }

    async save(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }
}