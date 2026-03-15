import { ChatInputCommandInteraction, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, BankAccount, GuildConfig } from '../../models';
import { formatCurrency } from '@codepro/shared';

export const elektrarena: BotCommand = {
  data: {
    name: 'elektrarena',
    description: '⚡ Platba za elektrinu',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const guildId = interaction.guildId!;
    const guildConfig = await GuildConfig.findOne({ serverId: guildId });
    const pricePerKwh = guildConfig?.prices?.electricity || 0.5;

    const embed = new EmbedBuilder()
      .setTitle('⚡ Elektráreň')
      .setColor(config.brandColor)
      .setDescription('Zaplatiť za elektrinu')
      .addFields(
        { name: 'Cena za 1 kWh', value: formatCurrency(pricePerKwh), inline: true },
      );

    const row = new ActionRowBuilder<ButtonBuilder>()
      .addComponents(
        new ButtonBuilder()
          .setCustomId('pay_electricity')
          .setLabel('⚡ Zaplatiť za elektrinu')
          .setStyle(ButtonStyle.Primary),
      );

    await interaction.reply({ embeds: [embed], components: [row] });
  },
};

export const cerpacia_stanica: BotCommand = {
  data: {
    name: 'cerpacia_stanica',
    description: '⛽ Čerpacia stanica',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const guildId = interaction.guildId!;
    const guildConfig = await GuildConfig.findOne({ serverId: guildId });
    const fuelPrices = guildConfig?.prices?.fuel || { B95: 1.6, B98: 1.75, DIESEL: 1.5, EV: 0.5 };

    const embed = new EmbedBuilder()
      .setTitle('⛽ Čerpacia stanica')
      .setColor(config.brandColor)
      .setDescription('Výber paliva')
      .addFields(
        { name: 'Benzín 95', value: formatCurrency(fuelPrices.B95 || 1.6) + '/l', inline: true },
        { name: 'Benzín 98', value: formatCurrency(fuelPrices.B98 || 1.75) + '/l', inline: true },
        { name: 'Diesel', value: formatCurrency(fuelPrices.DIESEL || 1.5) + '/l', inline: true },
        { name: 'EV Nabíjanie', value: formatCurrency(fuelPrices.EV || 0.5) + '/kWh', inline: true },
      );

    await interaction.reply({ embeds: [embed] });
  },
};

export const vodarenska: BotCommand = {
  data: {
    name: 'vodarenska',
    description: '💧 Vodárenská spoločnosť',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const guildId = interaction.guildId!;
    const guildConfig = await GuildConfig.findOne({ serverId: guildId });
    const waterPrices = guildConfig?.prices?.water || { CUBIC_METER: 8.2, LITER: 0.01 };

    const embed = new EmbedBuilder()
      .setTitle('💧 Vodárenská spoločnosť')
      .setColor(config.brandColor)
      .setDescription('Platba za vodu')
      .addFields(
        { name: 'm³ (s DPH)', value: formatCurrency(waterPrices.CUBIC_METER || 8.2), inline: true },
        { name: 'Liter (s DPH)', value: formatCurrency(waterPrices.LITER || 0.01), inline: true },
      );

    await interaction.reply({ embeds: [embed] });
  },
};

