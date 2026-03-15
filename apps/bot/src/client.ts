// ============================================
// CodePRO RP System - Discord Client Setup
// ============================================

import {
  Client,
  GatewayIntentBits,
  Partials,
  Collection,
  ChatInputCommandInteraction,
  SlashCommandBuilder,
  SlashCommandSubcommandsOnlyBuilder,
} from 'discord.js';

// Command interface
export interface BotCommand {
  data: any;
  execute: (interaction: ChatInputCommandInteraction) => Promise<void>;
}

// Extend Client to include commands collection
export class BotClient extends Client {
  commands: Collection<string, BotCommand> = new Collection();

  constructor() {
    super({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMessageReactions,
      ],
      partials: [
        Partials.Message,
        Partials.Channel,
        Partials.Reaction,
        Partials.GuildMember,
      ],
    });
  }
}
