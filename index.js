const { Telegraf, Markup } = require('telegraf');

const BOT_TOKEN = process.env.BOT_TOKEN || '9039007398:AAF6uIPGzxjBfaiePgEE2a_Wx_H0SxHN60Y';
const WEBAPP_URL = 'https://davidmurungi114-ctrl.github.io/COOLGUY-THE-HUCKER-BAN-CHECKER-/';

const bot = new Telegraf(BOT_TOKEN);

bot.start((ctx) => {
  return ctx.reply(
    `👋 Hello ${ctx.from.first_name}!\n\nWelcome to *COOLGUY BAN CHECKER V2* by COOLGUY THE HUCKER 🇺🇬\n\nThis is a MANUAL self-check guide for YOUR OWN WhatsApp number.\n\nTap the blue button below to open it 👇`,
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.webApp('💙 OPEN BAN CHECKER 💙', WEBAPP_URL)],
        [Markup.button.url('🌐 Open in Browser', WEBAPP_URL)]
      ])
    }
  );
});

bot.command('check', (ctx) => {
  return ctx.reply('Tap the button to open the checker 👇', Markup.inlineKeyboard([
    [Markup.button.webApp('💙 OPEN BAN CHECKER 💙', WEBAPP_URL)]
  ]));
});

bot.launch().then(() => console.log('COOLGUY BOT ONLINE ✅'));
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
