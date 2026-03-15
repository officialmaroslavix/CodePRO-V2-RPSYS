
import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, Vehicle } from '../../models';

export const moje_vozidla: BotCommand = {
  data: {
    name: 'moje_vozidla',
    description: '🚗 Zobrazí tvoje vozidlá',
    description_localizations: {
      'en-US': '🚗 Shows your vehicles',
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

    const vehicles = await Vehicle.find({ ownerId: userId, serverId: guildId });
    
    if (vehicles.length === 0) {
      await interaction.reply({ content: '❌ Nemáš žiadne zaregistrované vozidlá.', ephemeral: true });
      return;
    }

    const embed = new EmbedBuilder()
      .setTitle('🚗 Tvoje vozidlá')
      .setColor(config.brandColor)
      .setFooter({ text: `CodePRO RP | ${vehicles.length} vozidiel` })
      .setTimestamp();

    for (const vehicle of vehicles) {
      embed.addFields({
        name: `${vehicle.name} (${vehicle.licensePlate})`,
        value: `Typ: ${vehicle.type}\nFarba: ${vehicle.color}\nGaráž: ${vehicle.isInGarage ? '✅' : '❌'}`,
        inline: true,
      });
    }

    await interaction.reply({ embeds: [embed] });
  },
};

