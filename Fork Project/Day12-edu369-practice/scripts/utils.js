export function loopOver(items, callback) {
    items.forEach(callback);
}

export function createStudentCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}