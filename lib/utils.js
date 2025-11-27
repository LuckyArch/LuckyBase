/**
 * Add item to list if not exists
 * @param {Array} list 
 * @param {any} item 
 */
const addItem = (list, item) => {
    if (!list.includes(item)) {
        list.push(item)
        return true
    }
    return false
}

/**
 * Remove item from list if exists
 * @param {Array} list 
 * @param {any} item 
 */
const delItem = (list, item) => {
    let index = list.indexOf(item)
    if (index > -1) {
        list.splice(index, 1)
        return true
    }
    return false
}

/**
 * Sleep for ms
 * @param {number} ms 
 */
const sleep = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * Check if string is URL
 * @param {string} string 
 */
const isUrl = (string) => {
    return string.match(new RegExp(/https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&/=]*)/, 'gi'))
}

module.exports = { addItem, delItem, sleep, isUrl }
