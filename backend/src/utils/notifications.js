import TelegramBot from 'node-telegram-bot-api';
import env from '../config/env.js';

let bot = null;

if (env.telegram.botToken) {
    bot = new TelegramBot(env.telegram.botToken, { polling: false });
}

export const sendTelegramNotification = async (message) => {
    if (!bot || !env.telegram.chatId) {
        console.log('Telegram not configured, skipping notification');
        return;
    }

    try {
        await bot.sendMessage(env.telegram.chatId, message, { parse_mode: 'HTML' });
        console.log('✅ Telegram notification sent');
    } catch (error) {
        console.error('❌ Failed to send Telegram notification:', error.message);
    }
};

export const notifyNewCompetition = async (competition) => {
    const message = `
🎉 <b>New Competition Alert!</b>

<b>Title:</b> ${competition.title}
<b>Type:</b> ${competition.type.replace('_', ' ').toUpperCase()}
<b>Start:</b> ${new Date(competition.start_date).toLocaleString()}
<b>End:</b> ${new Date(competition.end_date).toLocaleString()}

${competition.description || ''}

Don't miss out! 🏆
  `;

    await sendTelegramNotification(message);
};

export const notifyCompetitionWinner = async (client, competition, prize) => {
    const message = `
🏆 <b>Competition Winner!</b>

<b>Winner:</b> ${client.email}
<b>Competition:</b> ${competition.title}
<b>Prize:</b> ${prize}

Congratulations! 🎊
  `;

    await sendTelegramNotification(message);
};
