import os from 'os'
import { performance } from 'perf_hooks'
import { toMono } from '../lib/font.js'

const handler = async (m, { conn, usedPrefix, command }) => {
    switch (command) {
        case 'ping': {
            let old = performance.now()
            let ram = (os.totalmem() - os.freemem()) / 1024 / 1024 / 1024
            let totalRam = os.totalmem() / 1024 / 1024 / 1024
            let uptime = os.uptime()
            let neww = performance.now()
            let speed = neww - old
            
            let txt = `\`${toMono('SERVER STATUS')}\`\n\n`
            txt += `*${toMono('SPEED')}* : ${speed.toFixed(4)} ms\n`
            txt += `*${toMono('RAM')}* : ${ram.toFixed(2)} GB / ${totalRam.toFixed(2)} GB\n`
            txt += `*${toMono('UPTIME')}* : ${formatTime(uptime)}\n`
            txt += `*${toMono('OS')}* : ${os.type()} ${os.release()} (${os.arch()})`
            
            m.reply(txt)
            break
        }

        case 'owner': {
            let owner = global.owner[0]
            await conn.sendContact(m.chat, [[owner[0], owner[1]]], m)
            break
        }
    }
}

handler.help = ['ping', 'owner']
handler.tags = ['info']
handler.command = /^(ping|owner)$/i

export default handler

function formatTime(seconds) {
    seconds = Number(seconds)
    var d = Math.floor(seconds / (3600 * 24))
    var h = Math.floor(seconds % (3600 * 24) / 3600)
    var m = Math.floor(seconds % 3600 / 60)
    var s = Math.floor(seconds % 60)
    var dDisplay = d > 0 ? d + (d == 1 ? " day, " : " days, ") : ""
    var hDisplay = h > 0 ? h + (h == 1 ? " hour, " : " hours, ") : ""
    var mDisplay = m > 0 ? m + (m == 1 ? " minute, " : " minutes, ") : ""
    var sDisplay = s > 0 ? s + (s == 1 ? " second" : " seconds") : ""
    return dDisplay + hDisplay + mDisplay + sDisplay
}
