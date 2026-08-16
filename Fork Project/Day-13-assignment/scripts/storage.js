export function saveLocal(key, value) {
    localStorage.setItem(key, value);
}

export function getLocal(key) {
    return localStorage.getItem(key);
}

export function saveSession(key, value) {
    sessionStorage.setItem(key, value);
}

export function getSession(key) {
    return sessionStorage.getItem(key);
}