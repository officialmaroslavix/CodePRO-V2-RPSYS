// ============================================
// CodePRO RP System - Bot Configuration
// ============================================

import dotenv from 'dotenv';
import path from 'path';

// Načítaj .env z root alebo z bot priečinka
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

export const config = {
  // Discord
  token: process.env.DISCORD_TOKEN || '',
  clientId: process.env.DISCORD_CLIENT_ID || '',

  // MongoDB
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/codepro-rp',

  // URLs
  apiUrl: process.env.API_URL || 'http://localhost:3001',
  webUrl: process.env.WEB_URL || 'http://localhost:3000',

  // Admin IDs
  adminIds: (process.env.ADMIN_DISCORD_IDS || '').split(',').filter(Boolean),

  // Bot info
  brandName: 'CodePRO',
  brandColor: 0x001F5C, // Navy Blue
  supportUrl: 'https://discord.gg/uMyKaenmzD',
  version: '2.0.0',
};

// Validácia povinných premenných
export function validateConfig(): void {
  if (!config.token) {
    console.error('❌ DISCORD_TOKEN nie je nastavený v .env súbore!');
    process.exit(1);
  }
  if (!config.clientId) {
    console.error('❌ DISCORD_CLIENT_ID nie je nastavený v .env súbore!');
    process.exit(1);
  }
}
