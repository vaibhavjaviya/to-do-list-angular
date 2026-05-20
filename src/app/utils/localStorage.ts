export class LocalStorage {

    setItem<K, T>(key: K, item: T) {
        let jsonString = JSON.stringify(item)
        localStorage.setItem(String(key), jsonString);
    }

    getItem<K, T>(key: K): T {
        let data = localStorage.getItem(String(key))
        return JSON.parse(data!);
    }
}