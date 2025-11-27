import { getMenuData } from '../menu.js'
import { toMono } from '../lib/font.js'
import fs from 'fs'

let handler = async (m, { conn, usedPrefix }) => {
    let tags = await getMenuData(conn, m)
    let text = ''
    text += `✧─── \`(${toMono('BOT INFO')})\`───✧\n`
    text += `🤖 *${toMono('NAMA')}* : ${global.packname}\n`
    text += `👑 *${toMono('OWNER')}* : ${global.owner[0][1]}\n`
    text += `⚡ *${toMono('PREFIX')}* : MULTI PREFIX\n`
    text += `📦 *${toMono('VERSI')}* : 2.3.5\n`
    text += `👥 *${toMono('USER')}* : ${Object.keys(global.db.data.users).length} USERS\n\n`

    const user = global.db.data.users[m.sender] || {}
    const money = user.money || 0
    const limit = user.limit || 0
    const registered = user.registered || false

    text += `✧─── \`(${toMono('USER INFO')})\` ───✧\n`
    text += `💳 *${toMono('REGISTER')}* : ${registered ? 'YES ✅' : 'BELUM ❌'}\n`
    text += `💰 *${toMono('SALDO')}* : RP ${money.toLocaleString()}\n`
    text += `📈 *${toMono('LIMIT')}* : ${limit}\n\n`

    for (let tag in tags) {
        text += `✧─── \`(${toMono(tag.toUpperCase())})\` ───✧\n`
        tags[tag].forEach(plugin => {
            plugin.help.forEach(help => {
                text += `• *${usedPrefix + toMono(help)}*\n`
            })
        })
        text += '\n'
    }

    let buttons = [
        { buttonId: '.owner', buttonText: { displayText: 'OWNER' }, type: 1 },
        { buttonId: '.ping', buttonText: { displayText: 'PING' }, type: 1 },
    ]
    await conn.sendMessage(m.chat, {
        document: fs.readFileSync('./assets/images/fakedoc.jpeg'),
        fileName: global.botName,
        mimetype: 'image/jpeg',
        fileLength: 99999999999999,
        pageCount: 2024,
        jpegThumbnail: fs.readFileSync('./assets/images/fakedoc.jpeg'),
        caption: text,
        contextInfo: {
            externalAdReply: {
                title: global.botName,
                body: 'Created by ' + global.owner[0][1],
                thumbnailUrl: global.thumbnailUrl,
                sourceUrl: global.linkSource,
                mediaType: 1,
                renderLargerThumbnail: true
            },
            forwardingScore: 999,
            isForwarded: true
        },
        buttons: buttons,
        headerType: 4,
        viewOnce: true
    }, { quoted: m })
}

handler.command = ['menu']

export default handler
