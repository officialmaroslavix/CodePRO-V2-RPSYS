
import { ChatInputCommandInteraction, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ModalBuilder, TextInputBuilder, TextInputStyle, ModalActionRowComponentBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, BankAccount, Invoice, GuildConfig } from '../../models';
import { generateInvoiceId, formatCurrency } from '@codepro/shared';

export const vystavit_fakturu: BotCommand = {
  data: {
    name: 'vystavit_fakturu',
    description: '💳 Vystaví faktúru',
    description_localizations: {
      'en-US': '💳 Issue an invoice',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.showModal(
      new ModalBuilder()
        .setCustomId('modal_faktura')
        .setTitle('Vystaviť faktúru')
        .addComponents(
          new ActionRowBuilder<ModalActionRowComponentBuilder>()
            .addComponents(
              new TextInputBuilder()
                .setCustomId('prijemca')
                .setLabel('Príjemca (Discord ID alebo @)')
                .setStyle(TextInputStyle.Short)
                .setRequired(true)
            ),
          new ActionRowBuilder<ModalActionRowComponentBuilder>()
            .addComponents(
              new TextInputBuilder()
                .setCustomId('suma')
                .setLabel('Suma (€)')
                .setStyle(TextInputStyle.Short)
                .setRequired(true)
            ),
          new ActionRowBuilder<ModalActionRowComponentBuilder>()
            .addComponents(
              new TextInputBuilder()
                .setCustomId('dovod')
                .setLabel('Dôvod')
                .setStyle(TextInputStyle.Short)
                .setRequired(true)
            ),
          new ActionRowBuilder<ModalActionRowComponentBuilder>()
            .addComponents(
              new TextInputBuilder()
                .setCustomId('komentar')
                .setLabel('Komentár')
                .setStyle(TextInputStyle.Paragraph)
                .setRequired(false)
            ),
        )
    );
  },
};

export const zaplatit_fakturu: BotCommand = {
  data: {
    name: 'zaplatit_fakturu',
    description: '💳 Zaplatí faktúru',
    description_localizations: {
      'en-US': '💳 Pay an invoice',
    },
    options: [
      {
        name: 'invoice_id',
        name_localizations: { 'en-US': 'invoice_id' },
        description: 'ID faktúry',
        description_localizations: { 'en-US': 'Invoice ID' },
        type: 3,
        required: true,
      },
    ],
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;
    const invoiceId = interaction.options.getString('invoice_id')!;

    const invoice = await Invoice.findOne({ invoiceId, serverId: guildId });
    if (!invoice) {
      await interaction.reply({ content: '❌ Faktúra neexistuje.', ephemeral: true });
      return;
    }

    if (invoice.recipientId !== userId) {
      await interaction.reply({ content: '❌ Táto faktúra nie je pre teba.', ephemeral: true });
      return;
    }

    if (invoice.status === 'PAID') {
      await interaction.reply({ content: '❌ Faktúra už bola zaplatená.', ephemeral: true });
      return;
    }

    if (invoice.status === 'CANCELLED') {
      await interaction.reply({ content: '❌ Faktúra bola zrušená.', ephemeral: true });
      return;
    }

    const senderAccount = await BankAccount.findOne({ accountId: invoice.senderAccountId });
    const recipientAccount = await BankAccount.findOne({ accountId: invoice.recipientAccountId });

    if (!senderAccount || senderAccount.balance < invoice.amount) {
      await interaction.reply({ content: '❌ Nemáš dostatok prostriedkov.', ephemeral: true });
      return;
    }

    senderAccount.balance -= invoice.amount;
    if (recipientAccount) {
      recipientAccount.balance += invoice.amount;
      await recipientAccount.save();
    }
    await senderAccount.save();

    invoice.status = 'PAID';
    await invoice.save();

    const embed = new EmbedBuilder()
      .setTitle('✅ Faktúra zaplatená')
      .setColor(config.brandColor)
      .addFields(
        { name: 'ID', value: invoice.invoiceId, inline: true },
        { name: 'Suma', value: formatCurrency(invoice.amount), inline: true },
        { name: 'Dôvod', value: invoice.reason, inline: false },
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

