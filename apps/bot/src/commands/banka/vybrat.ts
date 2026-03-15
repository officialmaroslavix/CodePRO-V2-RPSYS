
import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, BankAccount, Transaction } from '../../models';
import { formatCurrency } from '@codepro/shared';

export const vybrat_peniaze: BotCommand = {
  data: {
    name: 'vybrat_peniaze',
    description: '🏦 Vytiahne peniaze z bankového účtu',
    description_localizations: {
      'en-US': '🏦 Withdraw money from bank account',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;
    const suma = interaction.options.getNumber('suma') || 0;

    if (suma <= 0) {
      await interaction.reply({ content: '❌ Suma musí byť väčšia ako 0.', ephemeral: true });
      return;
    }

    const player = await Player.findOne({ discordId: userId, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Nemáš vytvorenú postavu.', ephemeral: true });
      return;
    }

    const bankAccount = await BankAccount.findOne({ accountId: player.mainBankAccountId });
    if (!bankAccount) {
      await interaction.reply({ content: '❌ Nemáš bankový účet.', ephemeral: true });
      return;
    }

    if (bankAccount.balance < suma) {
      await interaction.reply({ content: '❌ Nemáš dostatok prostriedkov na účte.', ephemeral: true });
      return;
    }

    bankAccount.balance -= suma;
    await bankAccount.save();

    await Transaction.create({
      serverId: guildId,
      accountId: bankAccount.accountId,
      type: 'WITHDRAW',
      amount: suma,
      description: 'Výber v hotovosti',
      performedBy: userId,
    });

    const embed = new EmbedBuilder()
      .setTitle('✅ Výber úspešný')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Suma', value: formatCurrency(suma), inline: true },
        { name: 'Nový zostatok', value: formatCurrency(bankAccount.balance), inline: true },
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

