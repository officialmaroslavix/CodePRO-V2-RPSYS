
import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, GuildConfig } from '../../models';

export const try_cmd: BotCommand = {
  data: {
    name: 'try',
    description: '🎲 Náhodné áno/nie',
    description_localizations: {
      'en-US': '🎲 Random yes/no',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const result = Math.random() < 0.5;
    const response = result ? '✅ Áno' : '❌ Nie';
    
    await interaction.reply({ content: `🎲 ${response}` });
  },
};

export const zatvorit: BotCommand = {
  data: {
    name: 'zatvorit',
    description: '🔒 Zatvorí obchod/prevádzku (vyžaduje admin)',
    description_localizations: {
      'en-US': '🔒 Close business (admin only)',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const member = await interaction.guild?.members.fetch(interaction.user.id);
    const isAdmin = member?.permissions.has('Administrator') || config.adminIds.includes(interaction.user.id);
    
    if (!isAdmin) {
      await interaction.reply({ content: '❌ Nemáš oprávnenie.', ephemeral: true });
      return;
    }

    await interaction.reply({ content: '🔒 Prevádzka bola zatvorená.' });
  },
};

export const otvorit: BotCommand = {
  data: {
    name: 'otvorit',
    description: '🔓 Otvorí obchod/prevádzku (vyžaduje admin)',
    description_localizations: {
      'en-US': '🔓 Open business (admin only)',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const member = await interaction.guild?.members.fetch(interaction.user.id);
    const isAdmin = member?.permissions.has('Administrator') || config.adminIds.includes(interaction.user.id);
    
    if (!isAdmin) {
      await interaction.reply({ content: '❌ Nemáš oprávnenie.', ephemeral: true });
      return;
    }

    await interaction.reply({ content: '🔓 Prevádzka bola otvorená.' });
  },
};

export const pouzivatelove_informacie: BotCommand = {
  data: {
    name: 'pouzivatelove_informacie',
    description: 'ℹ️ Zobrazí informácie o používateľovi',
    description_localizations: {
      'en-US': 'ℹ️ Shows user information',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const target = interaction.options.getUser('hrac') || interaction.user;
    const guildId = interaction.guildId!;

    const player = await Player.findOne({ discordId: target.id, serverId: guildId });
    
    const embed = new EmbedBuilder()
      .setTitle(`ℹ️ Informácie o ${target.username}`)
      .setColor(config.brandColor)
      .setThumbnail(target.displayAvatarURL())
      .addFields(
        { name: 'Discord', value: `<@${target.id}>`, inline: true },
        { name: 'ID', value: target.id, inline: true },
      );

    if (player) {
      embed.addFields(
        { name: 'Meno', value: `${player.firstName} ${player.lastName}`, inline: true },
        { name: 'Roblox', value: player.robloxNick || 'Neuvedené', inline: true },
        { name: 'Reputácia', value: `${player.reputation || 0}`, inline: true },
      );
    } else {
      embed.setDescription('⚠️ Hráč nemá vytvorenú postavu.');
    }

    await interaction.reply({ embeds: [embed] });
  },
};

