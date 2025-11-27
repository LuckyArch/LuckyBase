import { Sticker, createSticker, StickerTypes } from 'wa-sticker-formatter'

const handler = async (m, { conn, args, usedPrefix, command }) => {
    let q = m.quoted ? m.quoted : m
    let mime = (q.msg || q).mimetype || ''
    
    if (/image/.test(mime) || /video/.test(mime)) {
        if (/video/.test(mime) && (q.msg || q).seconds > 11) return m.reply('Maksimal 10 detik!')
        m.react('🕒')
        let img = await q.download()
        if (!img) return m.reply(`*Balas gambar/video dengan caption ${usedPrefix + command}*`)
        (/image/.test(mime)) ? await conn.sendImageAsSticker(m.chat, img, m) : await conn.sendVideoAsSticker(m.chat, img, m)
        m.react('✅')
    } else {
        m.reply(`*Balas gambar/video dengan caption ${usedPrefix + command}*`)
    }
}

handler.command = ['sticker', 's', 'stiker']
handler.help = ['sticker']
handler.tags = ['tools']
handler.limit = true

export default handler
