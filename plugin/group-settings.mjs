const handler = async (m, { conn, args, command }) => {
    if (!args[0] || !args[1]) {
        return m.reply(`
*Format Salah!*
Contoh:
.enable welcome
.disable antilink

*List Option:*
- welcome
- antilink
- mute
        `.trim())
    }

    const option = args[0].toLowerCase()
    const value = command === 'enable' ? true : false
    const chat = global.db.data.chats[m.chat]

    switch (option) {
        case 'welcome':
            if (chat.welcome === value) return m.reply(`Sudah ${value ? 'aktif' : 'nonaktif'} sebelumnya.`)
            chat.welcome = value
            m.reply(`Berhasil ${value ? 'mengaktifkan' : 'menonaktifkan'} welcome.`)
            break
        case 'antilink':
            if (chat.antilink === value) return m.reply(`Sudah ${value ? 'aktif' : 'nonaktif'} sebelumnya.`)
            chat.antilink = value
            m.reply(`Berhasil ${value ? 'mengaktifkan' : 'menonaktifkan'} antilink.`)
            break
        case 'mute':
            if (chat.mute === value) return m.reply(`Sudah ${value ? 'aktif' : 'nonaktif'} sebelumnya.`)
            chat.mute = value
            m.reply(`Berhasil ${value ? 'mengaktifkan' : 'menonaktifkan'} mute.`)
            break
        default:
            m.reply('Option tidak valid!')
    }
}

handler.command = ['enable', 'disable']
handler.admin = true
handler.group = true

export default handler
