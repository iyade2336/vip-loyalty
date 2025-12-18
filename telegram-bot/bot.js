import TelegramBot from 'node-telegram-bot-api';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;
const apiUrl = process.env.API_URL || 'http://localhost:5000/api';

if (!token || !chatId) {
    console.error('❌ Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
    process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

console.log('🤖 Telegram bot started!');
console.log(`📢 Sending notifications to chat: ${chatId}`);

// Send a welcome message
bot.sendMessage(chatId, '🎉 <b>VIP Loyalty Bot is now online!</b>\n\nYou will receive notifications about:\n- New competitions\n- Competition winners\n- Special VIP rewards', {
    parse_mode: 'HTML'
});

// Poll for new competitions every 5 minutes
const checkCompetitions = async () => {
    try {
        // This is a simplified version - in production, you'd track which competitions
        // have already been announced to avoid duplicates
        console.log('Checking for new competitions...');

        // Example: Could fetch from API and send notifications
        // const response = await axios.get(`${apiUrl}/competitions?status=upcoming`);
        // if (response.data.success) {
        //   // Process and send notifications
        // }
    } catch (error) {
        console.error('Error checking competitions:', error.message);
    }
};

// Check every 5 minutes
setInterval(checkCompetitions, 5 * 60 * 1000);

// Bot commands
bot.onText(/\/start/, (msg) => {
    const chatIdFrom = msg.chat.id;
    bot.sendMessage(chatIdFrom, `Welcome to VIP Loyalty Bot! 🎊\n\nYour Chat ID is: <code>${chatIdFrom}</code>\n\nUse this ID in your backend configuration.`, {
        parse_mode: 'HTML'
    });
});

bot.onText(/\/help/, (msg) => {
    const chatIdFrom = msg.chat.id;
    bot.sendMessage(chatIdFrom, `
<b>VIP Loyalty Bot Commands:</b>

/start - Get your chat ID
/help - Show this help message
/competitions - View active competitions
/leaderboard - View top players

<i>Notifications are sent automatically!</i>
  `, { parse_mode: 'HTML' });
});

bot.onText(/\/competitions/, async (msg) => {
    const chatIdFrom = msg.chat.id;
    try {
        bot.sendMessage(chatIdFrom, '🎯 Fetching active competitions...');
        // In production, fetch from API and format nicely
        bot.sendMessage(chatIdFrom, 'Visit the platform to see all competitions!');
    } catch (error) {
        bot.sendMessage(chatIdFrom, '❌ Failed to fetch competitions');
    }
});

// Error handling
bot.on('polling_error', (error) => {
    console.error('Polling error:', error);
});

process.on('SIGINT', () => {
    console.log('\n👋 Bot shutting down...');
    bot.stopPolling();
    process.exit(0);
});
