const DB_NAME = "Edu369DB";
const DB_VERSION = 2;
const STORE_NAME = "students";

function openDatabase() {
    return new Promise((resolve, reject) => {

        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {

            const db = event.target.result;

            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, {
                    keyPath: "id",
                    autoIncrement: true
                });
            }
        };

        request.onsuccess = () => {
            resolve(request.result);
        };

        request.onerror = () => {
            reject(request.error);
        };
    });
}


export function addStudent(student) {

    return openDatabase().then(db => {

        return new Promise((resolve, reject) => {

            const transaction =
                db.transaction(STORE_NAME, "readwrite");

            const store =
                transaction.objectStore(STORE_NAME);

            const request =
                store.add(student);

            request.onsuccess = () => {
                resolve(request.result);
            };

            request.onerror = () => {
                reject(request.error);
            };
        });
    });
}


export function getStudents() {

    return openDatabase().then(db => {

        return new Promise((resolve, reject) => {

            const transaction =
                db.transaction(STORE_NAME, "readonly");

            const store =
                transaction.objectStore(STORE_NAME);

            const request =
                store.getAll();

            request.onsuccess = () => {
                resolve(request.result);
            };

            request.onerror = () => {
                reject(request.error);
            };
        });
    });
}