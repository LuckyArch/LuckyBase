const fs = require('fs')
const path = require('path')
const { loader } = require('./logger.js')

const luckyFolder = path.join(__dirname, '../lucky')

const loadLucky = async () => {
    if (!fs.existsSync(luckyFolder)) fs.mkdirSync(luckyFolder)
    const files = fs.readdirSync(luckyFolder).filter(file => file.endsWith('.js'))
    for (const file of files) {
        try {
            const filePath = path.join(luckyFolder, file)
            delete require.cache[require.resolve(filePath)]
            require(filePath)
        } catch (e) {
            console.error(`Gagal memuat lucky ${file}:`, e)
        }
    }
    loader('LUCKY', `Berhasil memuat sistem Lucky`)
}

// Watcher
// Watcher
let watcher = {}
fs.watch(luckyFolder, async (eventType, filename) => {
    if (filename && filename.endsWith('.js')) {
        if (watcher[filename]) return
        watcher[filename] = true
        setTimeout(() => delete watcher[filename], 1000)

        const filePath = path.join(luckyFolder, filename)
        if (fs.existsSync(filePath)) {
            try {
                delete require.cache[require.resolve(filePath)]
                require(filePath)
                loader('UPDATE', `Lucky diperbarui: ${filename}`)
            } catch (e) {
                console.error(`Gagal memuat ulang lucky ${filename}:`, e)
            }
        } else {
            loader('DELETE', `Lucky dihapus: ${filename}`)
        }
    }
})

module.exports = { loadLucky }
