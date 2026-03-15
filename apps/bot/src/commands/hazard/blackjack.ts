
import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, BankAccount } from '../../models';
import { formatCurrency } from '@codepro/shared';

export const blackjack: BotCommand = {
  data: {
    name: 'blackjack',
    description: '♠️ Zahraj si blackjack',
    description_localizations: {
      'en-US': '♠️ Play blackjack',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;
    const suma = interaction.options.getNumber('suma') || 100;

    const player = await Player.findOne({ discordId: userId, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Nemáš vytvorenú postavu.', ephemeral: true });
      return;
    }

    const bankAccount = await BankAccount.findOne({ accountId: player.mainBankAccountId });
    if (!bankAccount || bankAccount.balance < suma) {
      await interaction.reply({ content: '❌ Nemáš dostatok prostriedkov.', ephemeral: true });
      return;
    }

    // Simple blackjack logic
    const playerCard = Math.floor(Math.random() * 11) + 1;
    const dealerCard = Math.floor(Math.random() * 11) + 1;
    
    let result = '';
    let win = false;
    
    if (playerCard > dealerCard) {
      result = '🎉 Vyhral si!';
      bankAccount.balance += suma;
      win = true;
    } else if (playerCard < dealerCard) {
      result = '💸 Prehral si!';
      bankAccount.balance -= suma;
    } else {
      result = '⚖️ Remíza!';
    }
    
    await bankAccount.save();

    const embed = new EmbedBuilder()
      .setTitle('♠️ Blackjack')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Tvoja karta', value: `${playerCard}`, inline: true },
        { name: 'Krupiér', value: `${dealerCard}`, inline: true },
        { name: 'Výsledok', value: result, inline: false },
        { name: 'Nový zostatok', value: formatCurrency(bankAccount.balance), inline: false },
      )
      .setFooter({ text: 'CodePRO RP System' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

export const hraci_automat: BotCommand = {
  data: {
    name: 'hraci_automat',
    description: '🎰 Zahraj si na hracom automate',
    description_localizations: {
      'en-US': '🎰 Play slot machine',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;
    const suma = interaction.options.getNumber('suma') || 50;

    const player = await Player.findOne({ discordId: userId, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Nemáš vytvorenú postavu.', ephemeral: true });
      return;
    }

    const bankAccount = await BankAccount.findOne({ accountId: player.mainBankAccountId });
    if (!bankAccount || bankAccount.balance < suma) {
      await interaction.reply({ content: '❌ Nemáš dostatok prostriedkov.', ephemeral: true });
      return;
    }

    // Slot machine symbols
    const symbols = ['🍒', '🍋', '🍇', '💎', '7️⃣'];
    const result = [
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
    ];

    let multiplier = 0;
    if (result[0] === result[1] && result[1] === result[2]) {
      if (result[0] === '7️⃣') multiplier = 10;
      else if (result[0] === '💎') multiplier = 5;
      else multiplier = 3;
    }

    const win = suma * multiplier;
    bankAccount.balance += win - suma;
    await bankAccount.save();

    const embed = new EmbedBuilder()
      .setTitle('🎰 Hrací automat')
      .setColor(config.brandColor)
      .setDescription(result.join('  '))
      .addFields(
        { name: 'Vsadená suma', value: formatCurrency(suma), inline: true },
        { name: 'Výhra', value: multiplier > 0 ? formatCurrency(win) : '0 €', inline: true },
        { name: 'Zostatok', value: formatCurrency(bankAccount.balance), inline: false },
      )
      .setFooter({ text: 'CodePRO RP System' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

