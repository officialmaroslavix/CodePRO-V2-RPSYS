import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, BankAccount } from '../../models';

export const zatvorit: BotCommand = {
  data: {
    name: 'zatvorit',
    description: '🚪 Zatvorí obchod / firmu',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const guildId = interaction.guildId!;
    const userId = interaction.user.id;

    const player = await Player.findOne({ discordId: userId, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Nemáš vytvorenú postavu.', ephemeral: true });
      return;
    }

    await interaction.reply({ content: '🚪 Obchod bol zatvorený.' });
  },
};

export const otvorit: BotCommand = {
  data: {
    name: 'otvorit',
    description: '🚪 Otvorí obchod / firmu',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const guildId = interaction.guildId!;
    const userId = interaction.user.id;

    const player = await Player.findOne({ discordId: userId, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Nemáš vytvorenú postavu.', ephemeral: true });
      return;
    }

    await interaction.reply({ content: '🚪 Obchod bol otvorený.' });
  },
};

export const dostih: BotCommand = {
  data: {
    name: 'dostih',
    description: '🏇 Dostihy - vsad a vyhraj',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const guildId = interaction.guildId!;
    const userId = interaction.user.id;
    const bet = interaction.options.getNumber('sazka') || 100;

    const player = await Player.findOne({ discordId: userId, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Nemáš vytvorenú postavu.', ephemeral: true });
      return;
    }

    const bankAccount = await BankAccount.findOne({ accountId: player.mainBankAccountId });
    if (!bankAccount || bankAccount.balance < bet) {
      await interaction.reply({ content: '❌ Nemáš dosť peňazí.', ephemeral: true });
      return;
    }

    const horses = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣'];
    const winner = horses[Math.floor(Math.random() * horses.length)];
    
    const embed = new EmbedBuilder()
      .setTitle('🏇 Dostihy')
      .setColor(config.brandColor)
      .setDescription('Vsadil si ' + bet + '€')
      .addFields(
        { name: 'Koňe', value: horses.join(' '), inline: false },
        { name: 'Výherca', value: winner, inline: true },
      );

    await interaction.reply({ embeds: [embed] });
  },
};

export const try_cmd: BotCommand = {
  data: {
    name: 'try',
    description: '🎲 Skús šťastie (áno/nie)',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const result = Math.random() > 0.5 ? '✅ Áno' : '❌ Nie';
    await interaction.reply({ content: result });
  },
};

export const pouzivatelove_informacie: BotCommand = {
  data: {
    name: 'pouzivatelove_informacie',
    description: '👤 Zobrazí informácie o používateľovi',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const user = interaction.options.getUser('hrac') || interaction.user;
    const guildId = interaction.guildId!;

    const player = await Player.findOne({ discordId: user.id, serverId: guildId });

    const embed = new EmbedBuilder()
      .setTitle('👤 Používateľské informácie')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Discord', value: user.tag, inline: true },
        { name: 'ID', value: user.id, inline: true },
      );

    if (player) {
      embed.addFields(
        { name: 'Meno', value: `${player.firstName} ${player.lastName}`, inline: true },
        { name: 'Roblox', value: player.robloxNick || 'N/A', inline: true },
      );
    } else {
      embed.addFields({ name: 'Postava', value: 'Nemá vytvorenú postavu', inline: true });
    }

    await interaction.reply({ embeds: [embed] });
  },
};

export const garaz: BotCommand = {
  data: {
    name: 'garaz',
    description: '🚗 Garáž - zobrazí tvoje vozidlá v garáži',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;

    const embed = new EmbedBuilder()
      .setTitle('🚗 Tvoja garáž')
      .setColor(config.brandColor)
      .setDescription('Garáž je v prevádzke.');

    await interaction.reply({ embeds: [embed] });
  },
};
