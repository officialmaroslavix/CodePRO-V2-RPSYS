
import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player } from '../../models';

export const inventar: BotCommand = {
  data: {
    name: 'inventar',
    description: '🎒 Zobrazí tvoj inventár',
    description_localizations: {
      'en-US': '🎒 Shows your inventory',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;

    const player = await Player.findOne({ discordId: userId, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Nemáš vytvorenú postavu.', ephemeral: true });
      return;
    }

    const items = player.inventory || [];
    
    const embed = new EmbedBuilder()
      .setTitle('🎒 Inventár')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Meno', value: `${player.firstName} ${player.lastName}`, inline: true },
        { name: 'Predmety', value: items.length > 0 ? items.join(', ') : 'Prázdny', inline: true },
      )
      .setFooter({ text: 'CodePRO RP System' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

