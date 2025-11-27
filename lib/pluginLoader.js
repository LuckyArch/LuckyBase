const fs = require('fs')
const path = require('path')
const { loader } = require('./logger.js')

const pluginFolder = path.join(__dirname, '../plugin')
global.plugins = {}

const loadPlugins = async () => {
    if (!fs.existsSync(pluginFolder)) fs.mkdirSync(pluginFolder)
    
    const files = fs.readdirSync(pluginFolder).filter(file => file.endsWith('.mjs'))
    
    for (const file of files) {
        try {
            const filePath = path.join(pluginFolder, file)
            const plugin = await import(`file://${filePath}?update=${Date.now()}`)
            global.plugins[file] = plugin.default || plugin
        } catch (e) {
            console.error(`Gagal memuat plugin ${file}:`, e)
        }
    }
    
    loader('PLUGINS', `Berhasil memuat ${Object.keys(global.plugins).length} plugin`)
}

// Watcher
// Watcher
let watcher = {}
fs.watch(pluginFolder, async (eventType, filename) => {
    if (filename && filename.endsWith('.mjs')) {
        if (watcher[filename]) return
        watcher[filename] = true
        setTimeout(() => delete watcher[filename], 1000)

        const filePath = path.join(pluginFolder, filename)
        if (fs.existsSync(filePath)) {
            try {
                const plugin = await import(`file://${filePath}?update=${Date.now()}`)
                global.plugins[filename] = plugin.default || plugin
                loader('UPDATE', `Plugin diperbarui: ${filename}`)
            } catch (e) {
                console.error(`Gagal memuat ulang plugin ${filename}:`, e)
            }
        } else {
            delete global.plugins[filename]
            loader('DELETE', `Plugin dihapus: ${filename}`)
        }
    }
})

module.exports = { loadPlugins }
