import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const handler = async (m, { conn, args, usedPrefix, command, text }) => {
    const pluginFolder = path.join(__dirname)
    if (command === 'saveplugin' || command === 'sf') {
        if (!text) return m.reply(`Nama filenya apa?\nContoh: ${usedPrefix + command} antilink`)
        if (!m.quoted) return m.reply('Balas code yang ingin disimpan!')
        let filename = text.endsWith('.mjs') ? text : text + '.mjs'
        let filepath = path.join(pluginFolder, filename)
        fs.writeFileSync(filepath, m.quoted.text)
        m.reply(`Berhasil menyimpan plugin ke ${filename}`)
    }

    if (command === 'delplugin' || command === 'df') {
        if (!text) return m.reply(`Nama filenya apa?\nContoh: ${usedPrefix + command} antilink`)
        let filename = text.endsWith('.mjs') ? text : text + '.mjs'
        let filepath = path.join(pluginFolder, filename)
        if (!fs.existsSync(filepath)) return m.reply('File tidak ditemukan!')
        
        fs.unlinkSync(filepath)
        m.reply(`Berhasil menghapus plugin ${filename}`)
    }

    if (command === 'searchplugin' || command === 'sp') {
        if (!text) return m.reply(`Cari apa?\nContoh: ${usedPrefix + command} anti`)
        let files = fs.readdirSync(pluginFolder).filter(file => file.endsWith('.mjs'))
        let matched = files.filter(file => file.toLowerCase().includes(text.toLowerCase()))
        if (matched.length === 0) return m.reply('Plugin tidak ditemukan!')
        m.reply(`*Plugin Ditemukan:*\n\n${matched.map(v => '- ' + v).join('\n')}`)
    }
}
handler.help = ['saveplugin <nama plugin>', 'delplugin <nama plugin>', 'searchplugin <nama plugin>']
handler.tags = ['owner']
handler.command = ['saveplugin', 'sf', 'delplugin', 'df', 'searchplugin', 'sp']
handler.owner = true

export default handler
