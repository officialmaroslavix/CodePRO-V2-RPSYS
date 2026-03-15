
import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player } from '../../models';
import { generateEmail, generatePhoneNumber } from '@codepro/shared';

export const moj_email: BotCommand = {
  data: {
    name: 'moj_email',
    description: '📧 Zobrazí tvoj email',
    description_localizations: {
      'en-US': '📧 Shows your email',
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

    const embed = new EmbedBuilder()
      .setTitle('📧 Môj email')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Email', value: player.email || 'Nemáš email', inline: true },
      )
      .setFooter({ text: 'CodePRO RP System' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

export const vytvorit_email: BotCommand = {
  data: {
    name: 'vytvorit_email',
    description: '📧 Vytvorí email',
    description_localizations: {
      'en-US': '📧 Create email',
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

    if (player.email) {
      await interaction.reply({ content: '❌ Už máš vytvorený email.', ephemeral: true });
      return;
    }

    player.email = generateEmail(player.robloxNick || player.firstName);
    await player.save();

    await interaction.reply({ content: `✅ Tvoj email bol vytvorený: **${player.email}**` });
  },
};

export const poslat_email: BotCommand = {
  data: {
    name: 'poslat_email',
    description: '📧 Pošle email',
    description_localizations: {
      'en-US': '📧 Send email',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply({ content: '📧 Funkcia odosielania emailu bude čoskoro dostupná!' });
  },
};

export const moje_cislo: BotCommand = {
  data: {
    name: 'moje_cislo',
    description: '📱 Zobrazí tvoj telefónne číslo',
    description_localizations: {
      'en-US': '📱 Shows your phone number',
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

    const embed = new EmbedBuilder()
      .setTitle('📱 Moje telefónne číslo')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Číslo', value: player.phoneNumber || 'Nemáš číslo', inline: true },
      )
      .setFooter({ text: 'CodePRO RP System' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

export const vytvorit_telefonne_cislo: BotCommand = {
  data: {
    name: 'vytvorit_telefonne_cislo',
    description: '📱 Vytvorí telefónne číslo',
    description_localizations: {
      'en-US': '📱 Create phone number',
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

    if (player.phoneNumber) {
      await interaction.reply({ content: '❌ Už máš vytvorené telefónne číslo.', ephemeral: true });
      return;
    }

    player.phoneNumber = generatePhoneNumber();
    await player.save();

    await interaction.reply({ content: `✅ Tvoje telefónne číslo bolo vytvorené: **${player.phoneNumber}**` });
  },
};

