const { Expo } = require('expo-server-sdk');
const expo = new Expo();

async function sendPushTokens(messages) {
  // messages: [{ to: token, title, body, data }]
  const expoMessages = messages.map(m => ({
    to: m.to,
    sound: 'default',
    title: m.title,
    body: m.body,
    data: m.data || {}
  }));
  let chunks = expo.chunkPushNotifications(expoMessages);
  for (let chunk of chunks) {
    try {
      const ticketChunk = await expo.sendPushNotificationsAsync(chunk);
      console.log('tickets', ticketChunk);
    } catch (error) {
      console.error(error);
    }
  }
}
module.exports = { sendPushTokens };
