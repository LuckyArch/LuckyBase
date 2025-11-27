const { LRUCache } = require('lru-cache')

// Options for the cache
const options = {
    max: 500, // Maximum number of items
    ttl: 1000 * 60 * 5, // 5 minutes TTL
    allowStale: false,
    updateAgeOnGet: true,
    updateAgeOnHas: false,
}

const cache = new LRUCache(options)

module.exports = cache
