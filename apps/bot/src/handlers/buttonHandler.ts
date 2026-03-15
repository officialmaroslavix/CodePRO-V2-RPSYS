// ============================================
// CodePRO RP System - Button Interaction Handler
// ============================================

import {
  ButtonInteraction,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  ActionRowBuilder,
  ModalActionRowComponentBuilder,
  EmbedBuilder,
} from 'discord.js';
import { config } from '../config';
import { Player, BankAccount, GuildConfig, License, Vehicle, Invoice, Ticket } from '../models';
import {
  Language,
  LicenseType,
  DrivingLicenseGroup,
  WeaponPermitType,
  InvoiceStatus,
  TicketStatus,
  getTranslations,
  t,
  generateRandomName,
  generateRandomDateOfBirth,
  generateIBAN,
  generateId,
  formatCurrency,
  canCreateIdCard,
} from '@codepro/shared';

/**
 * Hlavný router pre button interakcie
 */
export async function handleButtonInteraction(interaction: ButtonInteraction): Promise<void> {
  const customId = interaction.customId;

  // ---- Občiansky preukaz ----
  if (customId === 'create_id_card') {
    await handleCreateIdCard(interaction);
    return;
  }

  if (customId === 'random_id_card') {
    await handleRandomIdCard(interaction);
    return;
  }

  // ---- Vodičské oprávnenia ----
  if (customId.startsWith('buy_driving_')) {
    await handleBuyDrivingLicense(interaction);
    return;
  }

  // ---- Psychotesty ----
  if (customId === 'buy_psychotesty') {
    await handleBuyPsychotesty(interaction);
    return;
  }

  // ---- Zbrojné preukazy ----
  if (customId.startsWith('buy_weapon_')) {
    await handleBuyWeaponPermit(interaction);
    return;
  }

  // ---- Registrácia vozidla ----
  if (customId === 'register_vehicle') {
    await handleRegisterVehicle(interaction);
    return;
  }

  if (customId === 'edit_vehicle') {
    await handleEditVehicle(interaction);
    return;
  }

  // ---- Elektráreň ----
  if (customId === 'pay_electricity') {
    await handlePayElectricity(interaction);
    return;
  }

  // ---- Čerpacia stanica ----
  if (customId === 'buy_fuel') {
    await handleBuyFuel(interaction);
    return;
  }

  // ---- Vodáreň ----
  if (customId === 'pay_water') {
    await handlePayWater(interaction);
    return;
  }

  // ---- Faktúry ----
  if (customId.startsWith('invoice_pay_')) {
    await handleInvoicePay(interaction);
    return;
  }

  if (customId.startsWith('invoice_cancel_')) {
    await handleInvoiceCancel(interaction);
    return;
  }

  // ---- Ticket ----
  if (customId.startsWith('create_ticket_')) {
    await handleCreateTicket(interaction);
    return;
  }

  if (customId === 'close_ticket') {
    await handleCloseTicket(interaction);
    return;
  }
}

// ============================================
// Občiansky preukaz handlers
// ============================================

async function handleCreateIdCard(interaction: ButtonInteraction): Promise<void> {
  const guildId = interaction.guildId!;
  const userId = interaction.user.id;

  // Skontrolovať či už má postavu
  const existing = await Player.findOne({ discordId: userId, serverId: guildId });
  if (existing) {
    await interaction.reply({ content: '❌ Už máš vytvorený občiansky preukaz.', ephemeral: true });
    return;
  }

  // Skontrolovať licenčný limit
  const license = await License.findOne({ serverId: guildId });
  const licenseType = license?.type || LicenseType.BASIC;
  const playerCount = await Player.countDocuments({ serverId: guildId });

  if (!canCreateIdCard(licenseType, playerCount)) {
    await interaction.reply({
      content: '❌ Dosiahli ste limit 25 občianskych preukazov pre BASIC licenciu. Upgradujte na vyššiu licenciu.',
      ephemeral: true,
    });
    return;
  }

  // Otvoriť modal
  const modal = new ModalBuilder()
    .setCustomId('modal_create_id_card')
    .setTitle('Občiansky preukaz');

  const firstNameInput = new TextInputBuilder()
    .setCustomId('firstName')
    .setLabel('Meno')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setMaxLength(50);

  const lastNameInput = new TextInputBuilder()
    .setCustomId('lastName')
    .setLabel('Priezvisko')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setMaxLength(50);

  const dobInput = new TextInputBuilder()
    .setCustomId('dateOfBirth')
    .setLabel('Dátum narodenia (DD.MM.YYYY)')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('01.01.2000')
    .setMaxLength(10);

  const robloxInput = new TextInputBuilder()
    .setCustomId('robloxNick')
    .setLabel('Roblox Nick')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setMaxLength(50);

  modal.addComponents(
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(firstNameInput),
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(lastNameInput),
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(dobInput),
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(robloxInput),
  );

  await interaction.showModal(modal);
}

async function handleRandomIdCard(interaction: ButtonInteraction): Promise<void> {
  const guildId = interaction.guildId!;
  const userId = interaction.user.id;

  const existing = await Player.findOne({ discordId: userId, serverId: guildId });
  if (existing) {
    await interaction.reply({ content: '❌ Už máš vytvorený občiansky preukaz.', ephemeral: true });
    return;
  }

  const license = await License.findOne({ serverId: guildId });
  const licenseType = license?.type || LicenseType.BASIC;
  const playerCount = await Player.countDocuments({ serverId: guildId });

  if (!canCreateIdCard(licenseType, playerCount)) {
    await interaction.reply({
      content: '❌ Dosiahli ste limit 25 občianskych preukazov pre BASIC licenciu.',
      ephemeral: true,
    });
    return;
  }

  // Modal len pre Roblox Nick (meno a dátum sa vygenerujú)
  const modal = new ModalBuilder()
    .setCustomId('modal_random_id_card')
    .setTitle('Doplň Roblox Nick');

  const robloxInput = new TextInputBuilder()
    .setCustomId('robloxNick')
    .setLabel('Roblox Nick')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setMaxLength(50);

  modal.addComponents(
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(robloxInput),
  );

  await interaction.showModal(modal);
}

// ============================================
// Vodičské oprávnenia
// ============================================

async function handleBuyDrivingLicense(interaction: ButtonInteraction): Promise<void> {
  const guildId = interaction.guildId!;
  const userId = interaction.user.id;
  const group = interaction.customId.replace('buy_driving_', '') as DrivingLicenseGroup;

  await interaction.deferReply({ ephemeral: true });

  const player = await Player.findOne({ discordId: userId, serverId: guildId });
  if (!player) {
    await interaction.editReply({ content: '❌ Nemáš vytvorenú postavu.' });
    return;
  }

  if (player.drivingLicenses.includes(group)) {
    await interaction.editReply({ content: `❌ Už vlastníš vodičské oprávnenie skupiny ${group}.` });
    return;
  }

  const guildConfig = await GuildConfig.findOne({ serverId: guildId });
  const prices = guildConfig?.prices?.drivingLicense;
  const price = (prices as any)?.[group] || 2000;

  const bankAccount = await BankAccount.findOne({ accountId: player.mainBankAccountId });
  if (!bankAccount || bankAccount.balance < price) {
    await interaction.editReply({ content: `❌ Nedostatok prostriedkov. Potrebuješ ${formatCurrency(price)}.` });
    return;
  }

  bankAccount.balance -= price;
  await bankAccount.save();

  player.drivingLicenses.push(group);
  await player.save();

  await interaction.editReply({
    content: `✅ Vodičské oprávnenie skupiny **${group.replace(/_/g, ', ')}** bolo úspešne zakúpené za ${formatCurrency(price)}!`,
  });
}

// ============================================
// Psychotesty
// ============================================

async function handleBuyPsychotesty(interaction: ButtonInteraction): Promise<void> {
  const guildId = interaction.guildId!;
  const userId = interaction.user.id;

  await interaction.deferReply({ ephemeral: true });

  const player = await Player.findOne({ discordId: userId, serverId: guildId });
  if (!player) {
    await interaction.editReply({ content: '❌ Nemáš vytvorenú postavu.' });
    return;
  }

  if (player.hasPsychotesty) {
    await interaction.editReply({ content: '❌ Už máš platné psychotesty.' });
    return;
  }

  const guildConfig = await GuildConfig.findOne({ serverId: guildId });
  const price = guildConfig?.prices?.psychotesty || 200;

  const bankAccount = await BankAccount.findOne({ accountId: player.mainBankAccountId });
  if (!bankAccount || bankAccount.balance < price) {
    await interaction.editReply({ content: `❌ Nedostatok prostriedkov. Potrebuješ ${formatCurrency(price)}.` });
    return;
  }

  bankAccount.balance -= price;
  await bankAccount.save();

  player.hasPsychotesty = true;
  await player.save();

  await interaction.editReply({
    content: `✅ Psychotesty boli úspešne zakúpené za ${formatCurrency(price)}!`,
  });
}

// ============================================
// Zbrojné preukazy
// ============================================

async function handleBuyWeaponPermit(interaction: ButtonInteraction): Promise<void> {
  const guildId = interaction.guildId!;
  const userId = interaction.user.id;
  const permitType = interaction.customId.replace('buy_weapon_', '') as WeaponPermitType;

  await interaction.deferReply({ ephemeral: true });

  const player = await Player.findOne({ discordId: userId, serverId: guildId });
  if (!player) {
    await interaction.editReply({ content: '❌ Nemáš vytvorenú postavu.' });
    return;
  }

  if (!player.hasPsychotesty) {
    await interaction.editReply({ content: '❌ Pre zakúpenie zbrojného preukazu potrebuješ platné psychotesty.' });
    return;
  }

  if (player.weaponPermits.includes(permitType)) {
    await interaction.editReply({ content: `❌ Už vlastníš zbrojný preukaz typu ${permitType}.` });
    return;
  }

  const guildConfig = await GuildConfig.findOne({ serverId: guildId });
  const price = guildConfig?.prices?.weaponPermit?.[permitType] || 1000;

  const bankAccount = await BankAccount.findOne({ accountId: player.mainBankAccountId });
  if (!bankAccount || bankAccount.balance < price) {
    await interaction.editReply({ content: `❌ Nedostatok prostriedkov. Potrebuješ ${formatCurrency(price)}.` });
    return;
  }

  bankAccount.balance -= price;
  await bankAccount.save();

  player.weaponPermits.push(permitType);
  await player.save();

  await interaction.editReply({
    content: `✅ Zbrojný preukaz typu **${permitType}** bol úspešne zakúpený za ${formatCurrency(price)}!`,
  });
}

// ============================================
// Registrácia vozidla
// ============================================

async function handleRegisterVehicle(interaction: ButtonInteraction): Promise<void> {
  const modal = new ModalBuilder()
    .setCustomId('modal_register_vehicle')
    .setTitle('Registrácia vozidla');

  const nameInput = new TextInputBuilder()
    .setCustomId('vehicleName')
    .setLabel('Názov vozidla')
    .setStyle(TextInputStyle.Short)
    .setRequired(true);

  const typeInput = new TextInputBuilder()
    .setCustomId('vehicleType')
    .setLabel('Typ vozidla')
    .setStyle(TextInputStyle.Short)
    .setRequired(true);

  const plateInput = new TextInputBuilder()
    .setCustomId('licensePlate')
    .setLabel('ŠPZ')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setMaxLength(10);

  const colorInput = new TextInputBuilder()
    .setCustomId('vehicleColor')
    .setLabel('Farba')
    .setStyle(TextInputStyle.Short)
    .setRequired(true);

  modal.addComponents(
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(nameInput),
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(typeInput),
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(plateInput),
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(colorInput),
  );

  await interaction.showModal(modal);
}

async function handleEditVehicle(interaction: ButtonInteraction): Promise<void> {
  const modal = new ModalBuilder()
    .setCustomId('modal_edit_vehicle')
    .setTitle('Úprava registrácie vozidla');

  const plateInput = new TextInputBuilder()
    .setCustomId('licensePlate')
    .setLabel('Aktuálna ŠPZ (na identifikáciu)')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setMaxLength(10);

  const nameInput = new TextInputBuilder()
    .setCustomId('vehicleName')
    .setLabel('Nový názov vozidla')
    .setStyle(TextInputStyle.Short)
    .setRequired(false);

  const typeInput = new TextInputBuilder()
    .setCustomId('vehicleType')
    .setLabel('Nový typ vozidla')
    .setStyle(TextInputStyle.Short)
    .setRequired(false);

  const colorInput = new TextInputBuilder()
    .setCustomId('vehicleColor')
    .setLabel('Nová farba')
    .setStyle(TextInputStyle.Short)
    .setRequired(false);

  modal.addComponents(
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(plateInput),
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(nameInput),
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(typeInput),
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(colorInput),
  );

  await interaction.showModal(modal);
}

// ============================================
// Ekonomika – Elektráreň
// ============================================

async function handlePayElectricity(interaction: ButtonInteraction): Promise<void> {
  const modal = new ModalBuilder()
    .setCustomId('modal_pay_electricity')
    .setTitle('Platba za elektrinu');

  const kwhInput = new TextInputBuilder()
    .setCustomId('kwh')
    .setLabel('Počet kWh')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('500');

  modal.addComponents(
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(kwhInput),
  );

  await interaction.showModal(modal);
}

// ============================================
// Ekonomika – Čerpacia stanica (otvorí select menu)
// ============================================

async function handleBuyFuel(interaction: ButtonInteraction): Promise<void> {
  const { StringSelectMenuBuilder, ActionRowBuilder: ActionRow } = require('discord.js');

  const selectMenu = new StringSelectMenuBuilder()
    .setCustomId('select_fuel_type')
    .setPlaceholder('Vyberte typ paliva')
    .addOptions([
      { label: 'Shell V-Power Nitro+ Benzín', value: 'SHELL_V_POWER_NITRO_BENZIN', emoji: '⛽' },
      { label: 'Shell V-Power Nitro+ Diesel', value: 'SHELL_V_POWER_NITRO_DIESEL', emoji: '⛽' },
      { label: 'Shell FuelSave Natural 95', value: 'SHELL_FUELSAVE_NATURAL_95', emoji: '⛽' },
      { label: 'Shell FuelSave Diesel', value: 'SHELL_FUELSAVE_DIESEL', emoji: '⛽' },
      { label: 'Elektrina (nabíjanie EV)', value: 'EV_CHARGING', emoji: '🔌' },
    ]);

  const row = new ActionRow().addComponents(selectMenu);

  await interaction.reply({
    content: 'Vyberte typ paliva:',
    components: [row],
    ephemeral: true,
  });
}

// ============================================
// Ekonomika – Vodáreň (otvorí select menu)
// ============================================

async function handlePayWater(interaction: ButtonInteraction): Promise<void> {
  const { StringSelectMenuBuilder, ActionRowBuilder: ActionRow } = require('discord.js');

  const selectMenu = new StringSelectMenuBuilder()
    .setCustomId('select_water_type')
    .setPlaceholder('Vyberte typ vody')
    .addOptions([
      { label: 'Pitná voda - m³ s DPH', value: 'PITNA_M3_S_DPH', emoji: '💧' },
      { label: 'Pitná voda - m³ bez DPH', value: 'PITNA_M3_BEZ_DPH', emoji: '💧' },
      { label: 'Pitná voda - liter s DPH', value: 'PITNA_LITER_S_DPH', emoji: '💧' },
      { label: 'Pitná voda - liter bez DPH', value: 'PITNA_LITER_BEZ_DPH', emoji: '💧' },
      { label: 'Odpadová voda - m³ s DPH', value: 'ODPADOVA_M3_S_DPH', emoji: '🚿' },
      { label: 'Odpadová voda - m³ bez DPH', value: 'ODPADOVA_M3_BEZ_DPH', emoji: '🚿' },
      { label: 'Odpadová voda - liter s DPH', value: 'ODPADOVA_LITER_S_DPH', emoji: '🚿' },
      { label: 'Odpadová voda - liter bez DPH', value: 'ODPADOVA_LITER_BEZ_DPH', emoji: '🚿' },
    ]);

  const row = new ActionRow().addComponents(selectMenu);

  await interaction.reply({
    content: 'Vyberte typ vody:',
    components: [row],
    ephemeral: true,
  });
}

// ============================================
// Faktúry
// ============================================

async function handleInvoicePay(interaction: ButtonInteraction): Promise<void> {
  const invoiceId = interaction.customId.replace('invoice_pay_', '');

  await interaction.deferReply({ ephemeral: true });

  const invoice = await Invoice.findOne({ invoiceId });
  if (!invoice) {
    await interaction.editReply({ content: '❌ Faktúra nebola nájdená.' });
    return;
  }

  if (invoice.status !== InvoiceStatus.PENDING) {
    await interaction.editReply({ content: '❌ Táto faktúra už bola spracovaná.' });
    return;
  }

  if (invoice.recipientId !== interaction.user.id) {
    await interaction.editReply({ content: '❌ Túto faktúru môže zaplatiť iba príjemca.' });
    return;
  }

  // Nájsť účty
  const recipientPlayer = await Player.findOne({ discordId: invoice.recipientId, serverId: invoice.serverId });
  const issuerPlayer = await Player.findOne({ discordId: invoice.issuerId, serverId: invoice.serverId });

  if (!recipientPlayer?.mainBankAccountId || !issuerPlayer?.mainBankAccountId) {
    await interaction.editReply({ content: '❌ Bankový účet nebol nájdený.' });
    return;
  }

  const recipientAccount = await BankAccount.findOne({ accountId: recipientPlayer.mainBankAccountId });
  const issuerAccount = await BankAccount.findOne({ accountId: issuerPlayer.mainBankAccountId });

  if (!recipientAccount || recipientAccount.balance < invoice.amount) {
    await interaction.editReply({ content: `❌ Nedostatok prostriedkov. Potrebuješ ${formatCurrency(invoice.amount)}.` });
    return;
  }

  // Prevod
  recipientAccount.balance -= invoice.amount;
  await recipientAccount.save();

  if (issuerAccount) {
    issuerAccount.balance += invoice.amount;
    await issuerAccount.save();
  }

  invoice.status = InvoiceStatus.PAID;
  invoice.paidAt = new Date();
  await invoice.save();

  await interaction.editReply({ content: `✅ Faktúra ${invoiceId} bola úspešne zaplatená!` });

  // Aktualizovať embed v threade
  try {
    if (invoice.threadId && interaction.channel) {
      const thread = await interaction.guild?.channels.fetch(invoice.threadId);
      if (thread?.isTextBased()) {
        await (thread as any).send({
          embeds: [
            new EmbedBuilder()
              .setTitle(`✅ Faktúra ${invoiceId} zaplatená`)
              .setColor(0x00FF00)
              .setTimestamp(),
          ],
        });
      }
    }
  } catch {
    // Ignorovať chybu
  }
}

async function handleInvoiceCancel(interaction: ButtonInteraction): Promise<void> {
  const invoiceId = interaction.customId.replace('invoice_cancel_', '');

  await interaction.deferReply({ ephemeral: true });

  const invoice = await Invoice.findOne({ invoiceId });
  if (!invoice) {
    await interaction.editReply({ content: '❌ Faktúra nebola nájdená.' });
    return;
  }

  if (invoice.status !== InvoiceStatus.PENDING) {
    await interaction.editReply({ content: '❌ Táto faktúra už bola spracovaná.' });
    return;
  }

  if (invoice.issuerId !== interaction.user.id) {
    await interaction.editReply({ content: '❌ Túto faktúru môže zrušiť iba vystaviteľ.' });
    return;
  }

  invoice.status = InvoiceStatus.CANCELLED;
  await invoice.save();

  await interaction.editReply({ content: `✅ Faktúra ${invoiceId} bola zrušená.` });
}

// ============================================
// Ticket
// ============================================

async function handleCreateTicket(interaction: ButtonInteraction): Promise<void> {
  const category = interaction.customId.replace('create_ticket_', '') || 'general';
  const guildId = interaction.guildId!;
  const userId = interaction.user.id;

  await interaction.deferReply({ ephemeral: true });

  try {
    const guild = interaction.guild!;
    const ticketId = `ticket-${generateId().substring(0, 8)}`;

    // Vytvoriť kanál
    const channel = await guild.channels.create({
      name: `ticket-${interaction.user.username}`,
      parent: undefined, // Môže sa nastaviť cez dashboard
      permissionOverwrites: [
        {
          id: guild.id,
          deny: ['ViewChannel'],
        },
        {
          id: userId,
          allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory'],
        },
      ],
    });

    // Pridať support role permissions
    const guildConfig = await GuildConfig.findOne({ serverId: guildId });
    if (guildConfig?.roles?.support) {
      for (const roleId of guildConfig.roles.support) {
        try {
          await channel.permissionOverwrites.create(roleId, {
            ViewChannel: true,
            SendMessages: true,
            ReadMessageHistory: true,
          });
        } catch {
          // Role neexistuje
        }
      }
    }

    // Uvítací embed
    const embed = new EmbedBuilder()
      .setTitle('🎫 Vitajte v tickete')
      .setDescription('Popíšte váš problém a čakajte na odpoveď od supportu.')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Kategória', value: category, inline: true },
        { name: 'Vytvoril', value: `<@${userId}>`, inline: true },
      )
      .setTimestamp();

    const { ButtonBuilder, ButtonStyle, ActionRowBuilder: ActionRow } = require('discord.js');
    const closeButton = new ButtonBuilder()
      .setCustomId('close_ticket')
      .setLabel('Zatvoriť ticket')
      .setStyle(ButtonStyle.Danger)
      .setEmoji('🔒');

    const row = new ActionRow().addComponents(closeButton);

    await channel.send({ embeds: [embed], components: [row] });

    // Uložiť do DB
    await Ticket.create({
      ticketId,
      serverId: guildId,
      userId,
      category,
      channelId: channel.id,
      status: TicketStatus.OPEN,
    });

    await interaction.editReply({ content: `✅ Ticket bol vytvorený: <#${channel.id}>` });
  } catch (error) {
    console.error('Chyba pri vytváraní ticketu:', error);
    await interaction.editReply({ content: '❌ Nastala chyba pri vytváraní ticketu.' });
  }
}

async function handleCloseTicket(interaction: ButtonInteraction): Promise<void> {
  await interaction.deferReply({ ephemeral: true });

  const ticket = await Ticket.findOne({ channelId: interaction.channelId });
  if (!ticket) {
    await interaction.editReply({ content: '❌ Toto nie je ticket kanál.' });
    return;
  }

  ticket.status = TicketStatus.CLOSED;
  ticket.closedAt = new Date();
  await ticket.save();

  await interaction.editReply({ content: '✅ Ticket bude zatvorený o 5 sekúnd...' });

  setTimeout(async () => {
    try {
      const channel = await interaction.guild?.channels.fetch(interaction.channelId!);
      if (channel) {
        await channel.delete('Ticket zatvorený');
      }
    } catch {
      // Kanál už neexistuje
    }
  }, 5000);
}
