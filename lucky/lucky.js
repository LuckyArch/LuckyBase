const cmd = require('../lib/luckyEngine')

cmd.add({
    command: 'lucky',
    help: ['lucky'],
    tags: ['lucky'],
    owner: false,
    admin: false,
    premium: true
}, async (m, { conn }) => {
    m.reply('Ini adalah sistem Lucky!')
})
