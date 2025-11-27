const fs = require('fs')
const path = require('path')

const getMenuData = async (conn, m) => {
    let tags = {}
    for (let name in global.plugins) {
        let plugin = global.plugins[name]
        if (plugin.help && plugin.tags) {
            plugin.tags.forEach(tag => {
                if (!tags[tag]) tags[tag] = []
                tags[tag].push(plugin)
            })
        }
    }
    for (let cmd in global.lucky.commands) {
        let command = global.lucky.commands[cmd]
        if (command.help && command.tags) {
            command.tags.forEach(tag => {
                if (!tags[tag]) tags[tag] = []
                tags[tag].push(command)
            })
        }
    }
    const caseFile = fs.readFileSync(path.join(__dirname, 'case.js'), 'utf-8')
    const caseLines = caseFile.split('\n')
    let currentCategory = null
    caseLines.forEach(line => {
        if (line.trim().startsWith('// category:')) {
            currentCategory = line.split(':')[1].trim()
        } else if (line.trim().startsWith('// category end')) {
            currentCategory = null
        } else if (currentCategory && line.trim().startsWith('case')) {
            const cmdName = line.split("'")[1] || line.split('"')[1]
            if (cmdName) {
                if (!tags[currentCategory]) tags[currentCategory] = []
                tags[currentCategory].push({
                    help: [cmdName],
                    tags: [currentCategory]
                })
            }
        }
    })
    return tags
}

module.exports = { getMenuData }
