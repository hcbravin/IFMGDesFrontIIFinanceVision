function isStorageAvailable() {
    try {
        return typeof localStorage !== 'undefined';
    } catch (err) {
        console.error("Erro isStorageAvailable: ", err);
        return false;
    }
}

export function getData(key) {
    if (!isStorageAvailable()) {
        return null;
    }
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (error) {
        console.error("Erro getData: ", error);
        return null;
    }
}

export function storeData(key, item) {
    if (!isStorageAvailable()) {
        return null;
    }
    try {
        localStorage.setItem(key, JSON.stringify(item));
    } catch (error) {
        console.error("Erro storeData: ", error);
    }
}