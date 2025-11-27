/**
 * Database class for SQLite database
 * @author LuckyArchz
 * @version 1.0.0
 * @license MIT
 */

const Database = require('better-sqlite3')

class SQLiteDB {
    constructor(filepath) {
        this.file = filepath
        this.db = new Database(this.file)
        this.db.pragma('journal_mode = WAL')
        this.db.prepare('CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, data TEXT)').run()
        this.db.prepare('CREATE TABLE IF NOT EXISTS chats (id TEXT PRIMARY KEY, data TEXT)').run()
        this.db.prepare('CREATE TABLE IF NOT EXISTS settings (id TEXT PRIMARY KEY, data TEXT)').run()
        this.data = {
            users: {},
            chats: {},
            settings: {}
        }
    }

    read() {
        try {
            const users = this.db.prepare('SELECT * FROM users').all()
            const chats = this.db.prepare('SELECT * FROM chats').all()
            const settings = this.db.prepare('SELECT * FROM settings').all()

            this.data.users = users.reduce((acc, row) => {
                acc[row.id] = JSON.parse(row.data)
                return acc
            }, {})

            this.data.chats = chats.reduce((acc, row) => {
                acc[row.id] = JSON.parse(row.data)
                return acc
            }, {})

            this.data.settings = settings.reduce((acc, row) => {
                acc[row.id] = JSON.parse(row.data)
                return acc
            }, {})

        } catch (e) {
            console.error('Database read error:', e)
        }
    }

    write() {
        const insertUser = this.db.prepare('INSERT OR REPLACE INTO users (id, data) VALUES (?, ?)')
        const insertChat = this.db.prepare('INSERT OR REPLACE INTO chats (id, data) VALUES (?, ?)')
        const insertSetting = this.db.prepare('INSERT OR REPLACE INTO settings (id, data) VALUES (?, ?)')

        const transaction = this.db.transaction((data) => {
            for (const [id, val] of Object.entries(data.users)) {
                insertUser.run(id, JSON.stringify(val))
            }
            for (const [id, val] of Object.entries(data.chats)) {
                insertChat.run(id, JSON.stringify(val))
            }
            for (const [id, val] of Object.entries(data.settings)) {
                insertSetting.run(id, JSON.stringify(val))
            }
        })

        try {
            transaction(this.data)
        } catch (e) {
            console.error('Database write error:', e)
        }
    }
}

module.exports = SQLiteDB
