const mineflayer = require('mineflayer')

function startBot() {

    const bot = mineflayer.createBot({
        host: 'nvrmercysmp.falixsrv.me',
        username: 'AFKBot'
    })

    bot.on('spawn', () => {

        console.log('Bot joined!')

        // Start moving
        bot.setControlState('forward', true)

        // Change direction every 4 seconds
        setInterval(() => {

            bot.look(
                Math.random() * Math.PI * 2,
                0,
                true
            )

        }, 4000)
    })

    bot.on('end', () => {
        console.log('Disconnected! Reconnecting...')

        setTimeout(startBot, 5000)
    })

    bot.on('error', (err) => {
        console.log(err.message)
    })
}

startBot()
