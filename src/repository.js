export class Repository {
    constructor(storageKey) {
        this.storageKey = storageKey;
    } 

    async load() {
        const data = JSON.parse(localStorage.getItem(this.storageKey));
        return data?.length ? data : null;
    }

    async save(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }
}