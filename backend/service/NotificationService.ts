export const NotificationService = {
  async notifyUser(userId: string, message: string) {
    console.log(`Sending: ${message} to ${userId}`);
  }
};
