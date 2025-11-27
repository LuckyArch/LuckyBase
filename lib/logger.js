const chalk = require('chalk')

const log = (tag, message, color = 'green') => {
    console.log(chalk.bold[color](`[${tag}]`), chalk.white(message))
}

const info = (message) => {
    console.log(chalk.bold.cyan(`[INFO]`), chalk.white(message))
}

const error = (message, err) => {
    console.log(chalk.bold.red(`[ERROR]`), chalk.white(message))
    if (err) console.error(chalk.gray(err))
}

const warn = (message) => {
    console.log(chalk.bold.yellow(`[WARN]`), chalk.white(message))
}

const cmd = (command, user, location) => {
    console.log(chalk.bold.green(`[CMD]`), chalk.white(command), chalk.gray('from'), chalk.yellow(user), chalk.gray('in'), chalk.cyan(location))
}

const loader = (type, file) => {
    console.log(chalk.bold.magenta(`[LOAD]`), chalk.white(type), chalk.gray(file))
}

module.exports = { log, info, error, warn, cmd, loader }
