export async function before(m, { conn, isAdmin, isOwner }) {
    if (m.isGroup) {
        const chat = global.db.data.chats[m.chat]
        if (chat.antilink && !isAdmin && !isOwner) {
            if (m.body.includes('chat.whatsapp.com')) {
                if (m.key.fromMe) return
                await m.reply(`*Link Terdeteksi!*\nMaaf, kamu akan dikick karena mengirim link grup.`)
                await conn.groupParticipantsUpdate(m.chat, [m.sender], 'remove')
                await conn.sendMessage(m.chat, { delete: m.key })
            }
        }
    }
}

export const disabled = false
