require('./config.js')
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion, makeInMemoryStore, jidDecode, proto, getContentType } = require('wileys')
const { smsg } = require('./lib/simple.js')
const { loadPlugins } = require('./lib/pluginLoader.js')
const { loadLucky } = require('./lib/luckyLoader.js')
const caseHandler = require('./case.js')
const fs = require('fs')
const pino = require('pino')
const chalk = require('chalk')
const path = require('path')
const { Boom } = require('@hapi/boom')
const readline = require('readline')

const store = makeInMemoryStore({ logger: pino().child({ level: 'silent', stream: 'store' }) })

const Database = require('./lib/database.js')
const { log, info, error, warn, cmd } = require('./lib/logger.js')
const { addItem, delItem, sleep, isUrl } = require('./lib/utils.js')
const { imageToWebp, videoToWebp, writeExifImg, writeExifVid } = require('./lib/exif.js')
const cache = require('./lib/cache.js')

const database = new Database(path.join(__dirname, 'database/database.db'))
global.db = database
global.cache = cache
global.db.read()

setInterval(() => {
    global.db.write()
}, 30000)

const startBot = async () => {
    try {
        console.clear()
        console.log(chalk.bold.cyan(`
██╗     ██╗   ██╗ ██████╗██╗  ██╗██╗   ██╗
██║     ██║   ██║██╔════╝██║ ██╔╝╚██╗ ██╔╝
██║     ██║   ██║██║     █████╔╝  ╚████╔╝ 
██║     ██║   ██║██║     ██╔═██╗   ╚██╔╝  
███████╗╚██████╔╝╚██████╗██║  ██╗   ██║   
╚══════╝ ╚═════╝  ╚═════╝╚═╝  ╚═╝   ╚═╝   
        `))
        console.log(chalk.bold.green('--------------------------------------------------'))
        console.log(chalk.yellow(`[?] Creator  : LuckyArchz`))
        console.log(chalk.yellow(`[?] Library  : Wileys`))
        console.log(chalk.yellow(`[?] Version  : 1.0.0`))
        console.log(chalk.bold.green('--------------------------------------------------'))
        await loadPlugins()
        await loadLucky()
        const { state, saveCreds } = await useMultiFileAuthState(global.sessionName)
        const { version, isLatest } = await fetchLatestBaileysVersion()
        info(`Menggunakan WA v${version.join('.')}, isLatest: ${isLatest}`)
        const sock = makeWASocket({
            version,
            logger: pino({ level: 'silent' }),
            printQRInTerminal: !global.pairingNumber,
            auth: state,
            browser: ['Ubuntu', 'Chrome', '1.0.0'],
            cachedGroupMetadata: async (jid) => global.cache.get(jid)
        })

        store.bind(sock.ev)
        
        sock.decodeJid = (jid) => {
            if (!jid) return jid
            if (/:\d+@/gi.test(jid)) {
                let decode = jidDecode(jid) || {}
                return decode.user && decode.server && decode.user + '@' + decode.server || jid
            } else return jid
        }

        sock.sendFile = async (jid, path, filename = '', caption = '', quoted, ptt = false, options = {}) => {
            let type = await sock.getFile(path, true)
            let { res, data: file, filename: pathFile } = type
            if (res && res.status !== 200 || file.length <= 65536) {
                try { throw { json: JSON.parse(file.toString()) } }
                catch (e) { if (e.json) throw e.json }
            }
            let opt = { filename }
            if (quoted) opt.quoted = quoted
            if (!type) options.asDocument = true
            let mtype = '', mimetype = type.mime, convert
            if (/webp/.test(type.mime) || (/image/.test(type.mime) && options.asSticker)) mtype = 'sticker'
            else if (/image/.test(type.mime) || (/webp/.test(type.mime) && options.asImage)) mtype = 'image'
            else if (/video/.test(type.mime)) mtype = 'video'
            else if (/audio/.test(type.mime)) (convert = await (ptt ? toPTT : toAudio)(file, type.ext), file = convert.data, pathFile = convert.filename, mtype = 'audio', mimetype = 'audio/ogg; codecs=opus')
            else mtype = 'document'
            if (options.asDocument) mtype = 'document'

            delete options.asSticker
            delete options.asLocation
            delete options.asVideo
            delete options.asDocument
            delete options.asImage

            let message = {
                ...options,
                caption,
                ptt,
                [mtype]: { url: pathFile },
                mimetype
            }
            let m
            try {
                m = await sock.sendMessage(jid, message, { ...opt, ...options })
            } catch (e) {
                console.error(e)
                m = null
            } finally {
                if (!m) m = await sock.sendMessage(jid, { ...message, [mtype]: file }, { ...opt, ...options })
                return m
            }
        }

        sock.sendText = (jid, text, quoted = '', options) => sock.sendMessage(jid, { text: text, ...options }, { quoted })
        
        sock.getFile = async (PATH, returnAsFilename) => {
            let res, filename
            let data = Buffer.isBuffer(PATH) ? PATH : /^data:.*?\/.*?;base64,/i.test(PATH) ? Buffer.from(PATH.split`,`[1], 'base64') : /^https?:\/\//.test(PATH) ? await (res = await fetch(PATH)).buffer() : fs.existsSync(PATH) ? (filename = PATH, fs.readFileSync(PATH)) : typeof PATH === 'string' ? PATH : Buffer.alloc(0)
            if (!Buffer.isBuffer(data)) throw new TypeError('Result is not a buffer')
            let type = await getContentType(data) || {
                mime: 'application/octet-stream',
                ext: '.bin'
            }
            if (data && returnAsFilename && !filename) (filename = path.join(__dirname, './utils/' + new Date * 1 + '.' + type.ext), await fs.promises.writeFile(filename, data))
            return {
                res,
                filename,
                ...type,
                data
            }
        }

        sock.sendImageAsSticker = async (jid, path, quoted, options = {}) => {
            let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await fetch(path)).buffer() : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
            let buffer
            if (options && (options.packname || options.author)) {
                buffer = await writeExifImg(buff, options)
            } else {
                buffer = await imageToWebp(buff)
            }
            await sock.sendMessage(jid, { sticker: { url: buffer }, ...options }, { quoted })
            return buffer
        }

        sock.sendVideoAsSticker = async (jid, path, quoted, options = {}) => {
            let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await fetch(path)).buffer() : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0)
            let buffer
            if (options && (options.packname || options.author)) {
                buffer = await writeExifVid(buff, options)
            } else {
                buffer = await videoToWebp(buff)
            }
            await sock.sendMessage(jid, { sticker: { url: buffer }, ...options }, { quoted })
            return buffer
        }

        if (global.pairingNumber && !sock.authState.creds.registered) {
            info(`Meminta kode pairing untuk: ${global.pairingNumber}`)
            setTimeout(async () => {
                let code = await sock.requestPairingCode(global.pairingNumber)
                code = code?.match(/.{1,4}/g)?.join('-') || code
                console.log(chalk.bold.bgCyan.black(` CODE: ${code} `))
            }, 3000)
        }

        sock.ev.on('connection.update', async (update) => {
            const { connection, lastDisconnect } = update
            if (connection === 'close') {
                let reason = new Boom(lastDisconnect?.error)?.output.statusCode
                if (reason === DisconnectReason.badSession) {
                    error(`Sesi buruk, silakan hapus sesi dan scan ulang`)
                    process.exit()
                } else if (reason === DisconnectReason.connectionClosed) {
                    warn(`Koneksi ditutup, menghubungkan ulang...`)
                    startBot()
                } else if (reason === DisconnectReason.connectionLost) {
                    warn(`Koneksi hilang, menghubungkan ulang...`)
                    startBot()
                } else if (reason === DisconnectReason.connectionReplaced) {
                    error(`Koneksi diganti, sesi baru dibuka`)
                    process.exit()
                } else if (reason === DisconnectReason.loggedOut) {
                    error(`Perangkat keluar, silakan scan ulang`)
                    process.exit()
                } else if (reason === DisconnectReason.restartRequired) {
                    warn(`Restart diperlukan, merestart...`)
                    startBot()
                } else if (reason === DisconnectReason.timedOut) {
                    warn(`Koneksi timeout, menghubungkan ulang...`)
                    startBot()
                } else {
                    error(`Disconnect reason unknown: ${reason}`)
                    startBot()
                }
            } else if (connection === 'open') {
                log('CONNECTED', `Berhasil terhubung ke WhatsApp!`)
                log('USER', `${sock.user.name || sock.user.id}`)
            }
        })

        sock.ev.on('creds.update', saveCreds)

        sock.ev.on('messages.upsert', async chatUpdate => {
            try {
                let m = chatUpdate.messages[0]
                if (!m.message) return
                m.message = (Object.keys(m.message)[0] === 'ephemeralMessage') ? m.message.ephemeralMessage.message : m.message
                m = smsg(sock, m, store)          
                const isOwner = global.owner.map(v => v[0]).includes(m.sender.split('@')[0]) || m.key.fromMe
                const isPrems = global.prems.includes(m.sender)
                const isAdmin = m.isGroup ? (await sock.groupMetadata(m.chat)).participants.find(p => p.id === m.sender)?.admin : false
                if (m.sender) {
                    if (!global.db.data.users[m.sender]) {
                        global.db.data.users[m.sender] = {
                            limit: global.limit.free,
                            money: global.money.free,
                            exp: 0,
                            level: 0,
                            registered: false
                        }
                    } else {
                        let user = global.db.data.users[m.sender]
                        if (typeof user.limit === 'object') user.limit = global.limit.free
                        if (typeof user.money === 'object') user.money = global.money.free
                        if (typeof user.balance === 'object') user.money = global.money.free // Fix old balance key
                        if (user.balance && !user.money) {
                            user.money = user.balance
                            delete user.balance
                        }
                    }
                }
                if (m.chat) {
                    if (!global.db.data.chats[m.chat]) {
                        global.db.data.chats[m.chat] = {
                            antilink: false,
                            welcome: true,
                            mute: false
                        }
                    }
                }
                const prefix = global.prefix
                const isCmd = m.body && prefix.test(m.body)
                const command = isCmd ? m.body.replace(prefix, '').trim().split(' ')[0].toLowerCase() : ''
                const args = (m.body || '').trim().split(/ +/).slice(1)
                const text = args.join(' ')
                const usedPrefix = isCmd ? m.body.match(prefix)[0] : ''
                if (isCmd) {
                    cmd(command, m.pushName, m.isGroup ? 'Grup' : 'Private')
                }
                for (let name in global.plugins) {
                    let plugin = global.plugins[name]
                    if (plugin.before && typeof plugin.before === 'function') {
                        if (await plugin.before(m, { conn: sock, isOwner, isAdmin, isPrems })) return
                    }
                }
                for (let name in global.plugins) {
                    let plugin = global.plugins[name]
                    if (!plugin) continue
                    const isCommand = plugin.command instanceof RegExp ? 
                        plugin.command.test(command) : 
                        Array.isArray(plugin.command) ? 
                            plugin.command.includes(command) : 
                            plugin.command === command
                    if (isCommand) {
                        if (plugin.owner && !isOwner) {
                            m.reply(global.msg.owner)
                            continue
                        }
                        if (plugin.premium && !isPrems) {
                            m.reply(global.msg.premium)
                            continue
                        }
                        if (plugin.group && !m.isGroup) {
                            m.reply(global.msg.group)
                            continue
                        }
                        if (plugin.admin && !isAdmin) {
                            m.reply(global.msg.admin)
                            continue
                        }
                        if (plugin.private && m.isGroup) {
                            m.reply(global.msg.private)
                            continue
                        }
                        
                        // Limit Check
                        if (plugin.limit && !isOwner && !isPrems) {
                            let user = global.db.data.users[m.sender]
                            if (user.limit < 1) {
                                m.reply(global.msg.limit)
                                continue
                            }
                            user.limit -= 1
                            m.reply(`Limit terpakai: 1. Sisa: ${user.limit}`)
                        }

                        try {
                            await plugin(m, {
                                conn: sock,
                                user: m.sender,
                                args,
                                text,
                                usedPrefix,
                                command,
                                isOwner,
                                isAdmin,
                                isPrems
                            })
                        } catch (e) {
                            error(`Plugin ${name}:`, e)
                            m.reply('Terjadi kesalahan pada plugin ini.')
                        }
                        return 
                    }
                }
                if (global.lucky.commands[command]) {
                    const cmd = global.lucky.commands[command]
                     if (cmd.owner && !isOwner) {
                        m.reply(global.msg.owner)
                        return
                    }
                    if (cmd.premium && !isPrems) {
                        m.reply(global.msg.premium)
                        return
                    }
                    if (cmd.admin && !isAdmin) {
                        m.reply(global.msg.admin)
                        return
                    }
                    if (cmd.group && !m.isGroup) {
                        m.reply(global.msg.group)
                        return
                    }
                    if (cmd.private && m.isGroup) {
                        m.reply(global.msg.private)
                        return
                    }
                    if (cmd.limit && !isOwner && !isPrems) {
                        let user = global.db.data.users[m.sender]
                        if (user.limit < 1) {
                            m.reply(global.msg.limit)
                            return
                        }
                        user.limit -= 1
                        m.reply(`Limit terpakai: 1. Sisa: ${user.limit}`)
                    }

                    try {
                        await cmd.run(m, {
                            conn: sock,
                            args,
                            text,
                            isOwner,
                            isAdmin,
                            isPrems
                        })
                    } catch (e) {
                        error(`Lucky ${command}:`, e)
                        m.reply('Terjadi kesalahan pada command ini.')
                    }
                    return
                }
                await caseHandler(m, command, args, isOwner, isAdmin, isPrems, true)
                if ((m.body || '').startsWith('>')) {
                    if (!isOwner) return
                    try {
                        let evaled = await eval(text)
                        if (typeof evaled !== 'string') evaled = await require('util').inspect(evaled)
                        m.reply(evaled)
                    } catch (e) {
                        m.reply(String(e))
                    }
                }
            } catch (e) {
                console.error(e)
            }
        })
        
        sock.ev.on('groups.update', async ([event]) => {
            const metadata = await sock.groupMetadata(event.id)
            global.cache.set(event.id, metadata)
        })

        sock.ev.on('group-participants.update', async (anu) => {
            try {
                const metadata = await sock.groupMetadata(anu.id)
                global.cache.set(anu.id, metadata)
                
                const participants = anu.participants
                for (const num of participants) {
                    let ppuser
                    try {
                        ppuser = await sock.profilePictureUrl(num, 'image')
                    } catch {
                        ppuser = 'https://telegra.ph/file/24fa902ead26340f3df2c.png'
                    }
                    if (anu.action == 'add') {
                        const chat = global.db.data.chats[anu.id] || {}
                        if (chat.welcome) {
                            sock.sendMessage(anu.id, { 
                                text: `Halo @${num.split('@')[0]}!\nSelamat datang di *${metadata.subject}*`, 
                                contextInfo: {
                                    mentionedJid: [num],
                                    externalAdReply: {
                                        title: `Welcome`,
                                        body: metadata.subject,
                                        thumbnailUrl: ppuser,
                                        sourceUrl: '',
                                        mediaType: 1,
                                        renderLargerThumbnail: true
                                    }
                                }
                            })
                        }
                    }
                    if (anu.action == 'remove') {
                        const chat = global.db.data.chats[anu.id] || {}
                        if (chat.welcome) {
                            sock.sendMessage(anu.id, { 
                                text: `Selamat tinggal @${num.split('@')[0]}!\nSemoga tenang disana.`, 
                                contextInfo: {
                                    mentionedJid: [num],
                                    externalAdReply: {
                                        title: `Goodbye`,
                                        body: metadata.subject,
                                        thumbnailUrl: ppuser,
                                        sourceUrl: '',
                                        mediaType: 1,
                                        renderLargerThumbnail: true
                                    }
                                }
                            })
                        }
                    }
                }
            } catch (e) {
                console.error(e)
            }
        })

    } catch (e) {
        console.error('Gagal memulai bot:', e)
    }
}

process.on('uncaughtException', console.error)
process.on('unhandledRejection', console.error)

startBot()

