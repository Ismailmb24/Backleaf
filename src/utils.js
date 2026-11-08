export function debounce(callback, delay) {
    let timerId;

    return function(...arg) {
        clearTimeout(timerId);
        
        timerId = setTimeout(() => {
            callback.apply(this, arg);
        }, delay);
    }
}

export function generateId (salt) {
    const randPart = (Math.floor(Math.random() * 90000) + 10000).toString();
    const dateStamp = new Date().toISOString();
    return `${salt}-${randPart}-${dateStamp}`
}