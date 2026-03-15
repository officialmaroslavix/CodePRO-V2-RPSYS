
import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, BankAccount, Shift } from '../../models';
import { formatCurrency } from '@codepro/shared';

export const moje_sichty: BotCommand = {
  data: {
    name: 'moje_sichty',
    description: '💼 Zobrazí moje šichty',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;

    const shifts = await Shift.find({ playerId: userId, serverId: guildId }).sort({ date: -1 }).limit(10);

    const embed = new EmbedBuilder()
      .setTitle('💼 Moje šichty')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Počet šicht', value: `${shifts.length}`, inline: true },
      );

    if (shifts.length > 0) {
      const totalEarnings = shifts.reduce((sum, s) => sum + s.earnings, 0);
      embed.addFields({ name: 'Celkové zárobky', value: formatCurrency(totalEarnings), inline: true });
      
      const shiftText = shifts.map(s => `• ${s.job} - ${formatCurrency(s.earnings)} (${s.date.toLocaleDateString('sk-SK')})`).join('\n');
      embed.addFields({ name: 'Posledné šichty', value: shiftText, inline: false });
    } else {
      embed.addFields({ name: 'Šichty', value: 'Žiadne šichty', inline: false });
    }

    embed.setFooter({ text: 'CodePRO RP System' }).setTimestamp();
    await interaction.reply({ embeds: [embed] });
  },
};

export const nastupit_na_sichtu: BotCommand = {
  data: {
    name: 'nastupit_na_sichtu',
    description: '💼 Nastúpi na šichtu',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;

    const player = await Player.findOne({ discordId: userId, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Nemáš vytvorenú postavu.', ephemeral: true });
      return;
    }

    const job = interaction.options.getString('praca');
    const hours = interaction.options.getNumber('hodiny') || 8;
    const hourlyRate = interaction.options.getNumber('sadzba') || 10;

    const earnings = hours * hourlyRate;

    const shift = new Shift({
      playerId: userId,
      serverId: guildId,
      job: job || 'Práca',
      hours,
      hourlyRate,
      earnings,
      date: new Date(),
    });
    await shift.save();

    // Add earnings to bank
    const bankAccount = await BankAccount.findOne({ accountId: player.mainBankAccountId });
    if (bankAccount) {
      bankAccount.balance += earnings;
      await bankAccount.save();
    }

    await interaction.reply({ content: `✅ Nastúpil si na šichtu!\n**Práca:** ${job || 'Práca'}\n**Hodiny:** ${hours}\n**Zárobok:** ${formatCurrency(earnings)}` });
  },
};

