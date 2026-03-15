// ============================================
// CodePRO RP System - Bot Entry Point
// ============================================

import 'dotenv/config';
import mongoose from 'mongoose';
import { BotClient } from './client';
import { config } from './config';
import { registerEvents, loadCommands } from './handlers';

// Create bot instance
const client = new BotClient();

async function connectDatabase(): Promise<void> {
  try {
    await mongoose.connect(config.mongoUri);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
}

async function startBot(): Promise<void> {
  try {
    // Connect to database
    await connectDatabase();

    // Load commands
    await loadCommands(client);
    console.log(`✅ Loaded ${client.commands.size} commands`);

    // Register event handlers
    registerEvents(client);
    console.log('✅ Event handlers registered');

    // Login to Discord
    await client.login(config.token);
    console.log('✅ Bot logged in successfully');
  } catch (error) {
    console.error('❌ Failed to start bot:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n⚠️ Shutting down gracefully...');
  await mongoose.connection.close();
  client.destroy();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n⚠️ Shutting down gracefully...');
  await mongoose.connection.close();
  client.destroy();
  process.exit(0);
});

// Start the bot
startBot();
