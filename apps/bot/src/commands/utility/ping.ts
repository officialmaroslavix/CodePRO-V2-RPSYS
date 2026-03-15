import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';

export const ping: BotCommand = {
  data: {
    name: 'ping',
    description: '🏓 Zobrazí ping bota',
    description_localizations: {
      'en-US': '🏓 Shows bot ping',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const ping = interaction.client.ws.ping;
    const botPing = Date.now() - interaction.createdTimestamp;

    const embed = new EmbedBuilder()
      .setTitle('🏓 Ping')
      .setColor(config.brandColor)
      .addFields(
        { name: 'WebSocket Ping', value: `${ping}ms`, inline: true },
        { name: 'Response Time', value: `${botPing}ms`, inline: true },
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
