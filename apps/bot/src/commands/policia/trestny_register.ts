
import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, CriminalRecord, Fine, BankAccount } from '../../models';

export const moj_trestny_register: BotCommand = {
  data: {
    name: 'moj_trestny_register',
    description: '📂 Zobrazí môj trestný register',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;

    const player = await Player.findOne({ discordId: userId, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Nemáš vytvorenú postavu.', ephemeral: true });
      return;
    }

    const records = await CriminalRecord.find({ playerId: player._id }).sort({ date: -1 }).limit(10);
    
    const embed = new EmbedBuilder()
      .setTitle('📂 Môj trestný register')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Meno', value: `${player.firstName} ${player.lastName}`, inline: true },
        { name: 'Počet záznamov', value: `${records.length}`, inline: true },
      );

    if (records.length > 0) {
      const recordText = records.map(r => `• ${r.offense} - ${r.status}`).join('\n');
      embed.addFields({ name: 'Záznamy', value: recordText, inline: false });
    } else {
      embed.addFields({ name: 'Záznamy', value: 'Čistý trestný register', inline: false });
    }

    embed.setFooter({ text: 'CodePRO RP System' }).setTimestamp();
    await interaction.reply({ embeds: [embed] });
  },
};

export const moje_pokuty: BotCommand = {
  data: {
    name: 'moje_pokuty',
    description: '💰 Zobrazí moje pokuty',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;

    const fines = await Fine.find({ playerId: userId, serverId: guildId, status: 'UNPAID' });
    
    const embed = new EmbedBuilder()
      .setTitle('💰 Moje pokuty')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Nezaplatené', value: `${fines.length}`, inline: true },
      );

    if (fines.length > 0) {
      const total = fines.reduce((sum, f) => sum + f.amount, 0);
      embed.addFields({ name: 'Celkom', value: `${total} €`, inline: true });
      
      const fineText = fines.map(f => `• ${f.reason} - ${f.amount} €`).join('\n');
      embed.addFields({ name: 'Zoznam', value: fineText, inline: false });
    } else {
      embed.addFields({ name: 'Zoznam', value: 'Žiadne nezaplatené pokuty', inline: false });
    }

    embed.setFooter({ text: 'CodePRO RP System' }).setTimestamp();
    await interaction.reply({ embeds: [embed] });
  },
};

export const udelit_blacklist: BotCommand = {
  data: {
    name: 'udelit_blacklist',
    description: '🚫 Pridá hráča na čiernu listinu',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const member = await interaction.guild?.members.fetch(interaction.user.id);
    const isAdmin = member?.permissions.has('Administrator');
    
    if (!isAdmin) {
      await interaction.reply({ content: '❌ Nemáš oprávnenie.', ephemeral: true });
      return;
    }

    const target = interaction.options.getString('hrac');
    const reason = interaction.options.getString('dovod') || 'Nezadaný';
    
    if (!target) {
      await interaction.reply({ content: '❌ Musíš uviesť hráča.', ephemeral: true });
      return;
    }

    const targetId = target.replace(/[<@!>]/g, '');
    const guildId = interaction.guildId!;

    const player = await Player.findOne({ discordId: targetId, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Hráč neexistuje.', ephemeral: true });
      return;
    }

    player.isBlacklisted = true;
    player.blacklistReason = reason;
    await player.save();

    await interaction.reply({ content: `✅ Hráč <@${targetId}> bol pridaný na čiernu listinu. Dôvod: ${reason}` });
  },
};

