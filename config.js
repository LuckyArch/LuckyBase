const fs = require('fs')
const chalk = require('chalk')
const { toMono, toBold } = require('./lib/font')

global.owner = [
  ['628xxxxxx', 'LuckyArchz', true]
]

global.botName = `𝗟𝗨𝗖𝗞𝗬 𝗕𝗔𝗦𝗘`
global.thumbnailUrl = 'https://files.cloudkuimages.guru/images/04a06f117803.jpeg'
global.linkSource = 'https://whatsapp.com/channel/0029VaHVlV705MUiXvNfQ40W'

global.mods = [] 
global.prems = []

global.packname = `𝗟𝗨𝗖𝗞𝗬 𝗕𝗔𝗦𝗘`
global.author = `LuckyArchz`

global.sessionName = 'session'
global.pairingNumber = '628xxxxx' // Ganti dengan nomor botmu

global.prefix = /^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/
global.mode = 'public' // 'public' atau 'self'

global.APIs = {}

global.APIKeys = {}

// Limit & Game
global.limit = {
  free: 100,
  premium: 1000,
  vip: 'UNLIMITED'
}

global.money = {
  free: 10000,
  premium: 50000,
  vip: 1000000
}

// System Control
global.system = {
  lucky: true, // Aktifkan/Matikan sistem Lucky
  case: true,  // Aktifkan/Matikan sistem Case
  plugin: true // Aktifkan/Matikan sistem Plugin
}

global.msg = {
  owner: toMono("Ehehe~ ini khusus Owner yaa"),
  premium: toMono("Fitur ini cuma buat Premium~ ✨"),
  admin: toMono("Khusus Admin dulu yaa~"),
  group: toMono("Ini cuma bisa di Grup yaa~"),
  private: toMono("Chat aku di Private yaa~ 💌"),
  botAdmin: toMono("Aku harus jadi Admin dulu yaa~ 🥺"),
  wait: toMono("Tunggu sebentar yaa~ lagi diproses 🐾"),
  error: toMono("Uuupsss~ ada yang error 😿"),
  limit: toMono("Limit kamu habis yaa~ 😭"),
  done: toMono("Berhasil yaa~ ✨")
}

global.sticker = {
  packname: 'LuckyBase',
  author: 'LuckyArchz'
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log(chalk.redBright("Update 'config.js'"))
  delete require.cache[file]
  require(file)
})
