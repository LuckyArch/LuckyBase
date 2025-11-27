const toMono = (text) => {
    let original = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let mono = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ0123456789'
    let result = ''
    for (let i = 0; i < text.length; i++) {
        let index = original.indexOf(text[i])
        if (index !== -1) {
            result += mono[index]
        } else {
            result += text[i]
        }
    }
    return result
}

const toBold = (text) => {
    let original = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let bold = '𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗'
    let result = ''
    for (let i = 0; i < text.length; i++) {
        let index = original.indexOf(text[i])
        if (index !== -1) {
            result += bold[index]
        } else {
            result += text[i]
        }
    }
    return result
}

module.exports = { toMono, toBold }
