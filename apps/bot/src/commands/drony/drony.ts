import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, Drone } from '../../models';
import { generateId } from '@codepro/shared';

export const moje_drony: BotCommand = {
  data: {
    name: 'moje_drony',
    description: '🚁 Zobrazí tvoje drony',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;

    const drones = await Drone.find({ ownerId: userId, serverId: guildId });

    const embed = new EmbedBuilder()
      .setTitle('🚁 Tvoje drony')
      .setColor(config.brandColor)
      .addFields({ name: 'Počet dronov', value: `${drones.length}`, inline: true });

    if (drones.length > 0) {
      const droneText = drones.map(d => `• ${d.model}: ${d.name} (S/N: ${d.serialNumber})`).join('\n');
      embed.addFields({ name: 'Drony', value: droneText, inline: false });
    } else {
      embed.addFields({ name: 'Drony', value: 'Žiadne drony', inline: false });
    }

    embed.setFooter({ text: 'CodePRO RP System' }).setTimestamp();
    await interaction.reply({ embeds: [embed] });
  },
};

export const zaregistrovat_dron: BotCommand = {
  data: {
    name: 'zaregistrovat_dron',
    description: '🚁 Zaregistruje dron',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;

    const player = await Player.findOne({ discordId: userId, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Nemáš vytvorenú postavu.', ephemeral: true });
      return;
    }

    const droneName = interaction.options.getString('nazov');
    const droneModel = interaction.options.getString('model');

    if (!droneName || !droneModel) {
      await interaction.reply({ content: '❌ Musíš uviesť názov a model dronu.', ephemeral: true });
      return;
    }

    const droneId = generateId();
    const serialNumber = `DR-${Date.now().toString(36).toUpperCase()}`;

    await Drone.create({
      droneId,
      serverId: guildId,
      ownerId: userId,
      name: droneName,
      model: droneModel,
      serialNumber,
    });

    await interaction.reply({ content: `✅ Dron bol zaregistrovaný!\n**Názov:** ${droneName}\n**Model:** ${droneModel}\n**Sériové číslo:** ${serialNumber}` });
  },
};

export const odstranit_registraciu_bl: BotCommand = {
  data: {
    name: 'odstranit_registraciu_bl',
    description: '🚁 Odstráni registráciu dronu',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const serialNumber = interaction.options.getString('seriove_cislo');
    const guildId = interaction.guildId!;

    if (!serialNumber) {
      await interaction.reply({ content: '❌ Musíš uviesť sériové číslo.', ephemeral: true });
      return;
    }

    const drone = await Drone.findOne({ serialNumber, serverId: guildId });
    if (!drone) {
      await interaction.reply({ content: '❌ Dron s týmto sériovým číslom neexistuje.', ephemeral: true });
      return;
    }

    await drone.deleteOne();
    await interaction.reply({ content: `✅ Registrácia dronu ${serialNumber} bola odstránená.` });
  },
};
