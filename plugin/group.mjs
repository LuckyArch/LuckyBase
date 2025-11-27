
const handler = async (m, { conn, args, text, usedPrefix, command, participants, isOwner }) => {
    let chat = global.db.data.chats[m.chat] || {}
    
    switch (command) {
        case 'hidetag': {
            if (!text && !m.quoted) return m.reply(`Teksnya mana?\nContoh: ${usedPrefix + command} Halo semua!`)
            let txt = m.quoted ? m.quoted.text : text
            let users = participants.map(u => u.id)
            await conn.sendMessage(m.chat, { text: txt, mentions: users }, { quoted: m })
            break
        }

        case 'kick': {
            let users = m.mentionedJid[0] ? m.mentionedJid : m.quoted ? [m.quoted.sender] : [text.replace(/[^0-9]/g, '') + '@s.whatsapp.net']
            if (!users[0]) return m.reply(`Tag atau reply orang yang mau dikick!`)
            await conn.groupParticipantsUpdate(m.chat, users, 'remove')
            m.reply(`Berhasil mengeluarkan ${users.length} orang.`)
            break
        }

        case 'add': {
            let users = m.quoted ? [m.quoted.sender] : [text.replace(/[^0-9]/g, '') + '@s.whatsapp.net']
            if (!users[0]) return m.reply(`Nomornya mana? Contoh: ${usedPrefix + command} 628xxxxx`)
            await conn.groupParticipantsUpdate(m.chat, users, 'add')
            m.reply(`Berhasil menambahkan user.`)
            break
        }

        case 'promote': {
            let users = m.mentionedJid[0] ? m.mentionedJid : m.quoted ? [m.quoted.sender] : [text.replace(/[^0-9]/g, '') + '@s.whatsapp.net']
            if (!users[0]) return m.reply(`Tag atau reply orang yang mau dijadikan admin!`)
            await conn.groupParticipantsUpdate(m.chat, users, 'promote')
            m.reply(`Berhasil menaikkan jabatan.`)
            break
        }

        case 'demote': {
            let users = m.mentionedJid[0] ? m.mentionedJid : m.quoted ? [m.quoted.sender] : [text.replace(/[^0-9]/g, '') + '@s.whatsapp.net']
            if (!users[0]) return m.reply(`Tag atau reply admin yang mau diturunkan!`)
            await conn.groupParticipantsUpdate(m.chat, users, 'demote')
            m.reply(`Berhasil menurunkan jabatan.`)
            break
        }

        case 'group': {
            if (!args[0]) return m.reply(`Pilih open atau close?\nContoh: ${usedPrefix + command} close`)
            if (args[0] === 'open') {
                await conn.groupSettingUpdate(m.chat, 'announcement', false)
                m.reply('Grup berhasil dibuka!')
            } else if (args[0] === 'close') {
                await conn.groupSettingUpdate(m.chat, 'announcement', true)
                m.reply('Grup berhasil ditutup!')
            } else {
                m.reply(`Pilih open atau close?`)
            }
            break
        }

        case 'link': {
            let code = await conn.groupInviteCode(m.chat)
            m.reply(`https://chat.whatsapp.com/${code}`)
            break
        }

        case 'revoke': {
            let code = await conn.groupRevokeInvite(m.chat)
            m.reply(`Link grup berhasil direset.\nLink baru: https://chat.whatsapp.com/${code}`)
            break
        }
    }
}

handler.help = ['hidetag', 'kick', 'add', 'promote', 'demote', 'group', 'link', 'revoke']
handler.tags = ['group']
handler.command = /^(hidetag|kick|add|promote|demote|group|link|revoke)$/i
handler.group = true
handler.admin = true
handler.botAdmin = true

export default handler
