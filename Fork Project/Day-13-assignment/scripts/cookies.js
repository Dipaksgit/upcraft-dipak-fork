export function setCookie(key, value) {
    document.cookie = `${key}=${value}; max-age=86400; path=/`;
}

export function getCookies() {
    return document.cookie;
}