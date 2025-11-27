require('./config.js')

module.exports = async function caseHandler(m, command, args, isOwner, isAdmin, isPremium, isRegistered) {
    switch (command) {
        // category: ai
        case 'chatgpt':
            if (!isPremium) return m.reply(global.msg.premium)
            m.reply('Pong! ChatGPT di sini.')
            break
        // category end

        // category: main
        case 'ping':
            m.reply('Pong!')
            break
        // category end
    }
}
