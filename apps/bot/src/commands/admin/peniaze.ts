pps/bot/src/commands/admin/peniaze.ts</path>
<parameter name="content">
import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, BankAccount } from '../../models';
import { formatCurrency } from '@codepro/shared';

export const admin_peniaze: BotCommand = {
  data: {
    name: 'admin_peniaze',
    description: '💰 Admin: Pridá/odoberie peniaze hráčovi',
    description_localizations: {
      'en-US': '💰 Admin: Add/remove player money',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    if (!interaction.member) return;
    
    const member = await interaction.guild?.members.fetch(interaction.user.id);
    const isAdmin = member?.permissions.has('Administrator') || config.adminIds.includes(interaction.user.id);
    
    if (!isAdmin) {
      await interaction.reply({ content: '❌ Nemáš oprávnenie používať tento príkaz.', ephemeral: true });
      return;
    }

    const subcommand = interaction.options.getSubcommand();
    const target = interaction.options.getUser('hrac');
    const suma = interaction.options.getNumber('suma');

    if (!target || !suma) {
      await interaction.reply({ content: '❌ Musíš uviesť hráča a sumu.', ephemeral: true });
      return;
    }

    const player = await Player.findOne({ discordId: target.id, serverId: interaction.guildId });
    
    if (!player) {
      await interaction.reply({ content: '❌ Hráč nemá vytvorenú postavu.', ephemeral: true });
      return;
    }

    const bankAccount = await BankAccount.findOne({ accountId: player.mainBankAccountId });
    
    if (!bankAccount) {
      await interaction.reply({ content: '❌ Hráč nemá bankový účet.', ephemeral: true });
      return;
    }

    if (subcommand === 'pridat') {
      bankAccount.balance += suma;
      await bankAccount.save();
      
      await interaction.reply({ 
        content: `✅ Pridaných ${formatCurrency(suma)} na účet hráča <@${target.id}>` 
      });
    } else if (subcommand === 'odobrat') {
      if (bankAccount.balance < suma) {
        await interaction.reply({ content: '❌ Hráč nemá dostatok prostriedkov.', ephemeral: true });
        return;
      }
      
      bankAccount.balance -= suma;
      await bankAccount.save();
      
      await interaction.reply({ 
        content: `✅ Odobraných ${formatCurrency(suma)} z účtu hráča <@${target.id}>` 
      });
    }
  },
};
