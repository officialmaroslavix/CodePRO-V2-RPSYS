
import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player } from '../../models';

export const rep: BotCommand = {
  data: {
    name: 'rep',
    description: '👍 Zobrazí tvoju reputáciu',
    description_localizations: {
      'en-US': '👍 Shows your reputation',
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
      .setTitle('👍 Reputácia')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Meno', value: `${player.firstName} ${player.lastName}`, inline: true },
        { name: 'Reputácia', value: `${player.reputation || 0} bodov`, inline: true },
      )
      .setFooter({ text: 'CodePRO RP System' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

export const rep_plus: BotCommand = {
  data: {
    name: 'rep_plus',
    description: '👍 Pridá reputáciu hráčovi (+1)',
    description_localizations: {
      'en-US': '👍 Add reputation to player (+1)',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const target = interaction.options.getUser('hrac');
    if (!target) {
      await interaction.reply({ content: '❌ Musíš uviesť hráča.', ephemeral: true });
      return;
    }

    const guildId = interaction.guildId!;
    const player = await Player.findOne({ discordId: target.id, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Hráč nemá vytvorenú postavu.', ephemeral: true });
      return;
    }

    player.reputation = (player.reputation || 0) + 1;
    await player.save();

    await interaction.reply({ content: `✅ Pridaný 1 bod reputácie hráčovi <@${target.id}>` });
  },
};

export const rep_minus: BotCommand = {
  data: {
    name: 'rep_minus',
    description: '👎 Odebere reputáciu hráčovi (-1)',
    description_localizations: {
      'en-US': '👎 Remove reputation from player (-1)',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const target = interaction.options.getUser('hrac');
    if (!target) {
      await interaction.reply({ content: '❌ Musíš uviesť hráča.', ephemeral: true });
      return;
    }

    const guildId = interaction.guildId!;
    const player = await Player.findOne({ discordId: target.id, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Hráč nemá vytvorenú postavu.', ephemeral: true });
      return;
    }

    player.reputation = Math.max(0, (player.reputation || 0) - 1);
    await player.save();

    await interaction.reply({ content: `✅ Odobratý 1 bod reputácie hráčovi <@${target.id}>` });
  },
};

