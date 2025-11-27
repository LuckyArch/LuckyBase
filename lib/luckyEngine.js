global.lucky = {
    commands: {},
    all: [],
    cron: []
}

const cmd = {
    add: (options, handler) => {
        // options: { command, help, tags, ... }
        if (!options.command) return
        
        const commands = Array.isArray(options.command) ? options.command : [options.command]
        
        commands.forEach(c => {
            global.lucky.commands[c] = {
                ...options,
                run: handler
            }
        })
    },
    
    all: (handler) => {
        global.lucky.all.push(handler)
    },
    
    cron: (expression, handler) => {
        global.lucky.cron.push({ expression, handler })
    }
}

module.exports = cmd
