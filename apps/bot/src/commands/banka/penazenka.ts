pps/bot/src/commands/banka/penazenka.ts</path>
<parameter name="content">
import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, BankAccount } from '../../models';
import { formatCurrency } from '@codepro/shared';

export const penazenka: BotCommand = {
  data: {
    name: 'penazenka',
    description: '💰 Zobrazí stav tvojej peňaženky',
    description_localizations: {
      'en-US': '💰 Shows your wallet balance',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;

    const player = await Player.findOne({ discordId: userId, serverId: guildId });
    
    if (!player) {
      await interaction.reply({ 
        content: '❌ Nemáš vytvorenú postavu. Použi `/vytvorit_postavu` alebo vytvor občiansky preukaz.',
        ephemeral: true 
      });
      return;
    }

    const bankAccount = await BankAccount.findOne({ accountId: player.mainBankAccountId });
    
    if (!bankAccount) {
      await interaction.reply({ 
        content: '❌ Nemáš bankový účet.',
        ephemeral: true 
      });
      return;
    }

    const embed = new EmbedBuilder()
      .setTitle('💰 Peňaženka')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Meno', value: `${player.firstName} ${player.lastName}`, inline: true },
        { name: 'IBAN', value: bankAccount.accountId, inline: true },
        { name: 'Zostatok', value: formatCurrency(bankAccount.balance), inline: true },
      )
      .setFooter({ text: 'CodePRO RP System' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};
