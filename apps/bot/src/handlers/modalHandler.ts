  // ============================================
// CodePRO RP System - Modal Interaction Handler
// ============================================

import { ModalSubmitInteraction, EmbedBuilder } from 'discord.js';
import { config } from '../config';
import { Player, BankAccount, Vehicle, GuildConfig } from '../models';
import {
  generateRandomName,
  generateRandomDateOfBirth,
  generateIBAN,
  generateId,
  formatCurrency,
} from '@codepro/shared';

/**
 * Hlavný router pre modal submit interakcie
 */
export async function handleModalInteraction(interaction: ModalSubmitInteraction): Promise<void> {
  const customId = interaction.customId;

  if (customId === 'modal_create_id_card') {
    await handleCreateIdCardModal(interaction);
    return;
  }

  if (customId === 'modal_random_id_card') {
    await handleRandomIdCardModal(interaction);
    return;
  }

  if (customId === 'modal_register_vehicle') {
    await handleRegisterVehicleModal(interaction);
    return;
  }

  if (customId === 'modal_edit_vehicle') {
    await handleEditVehicleModal(interaction);
    return;
  }

  if (customId === 'modal_pay_electricity') {
    await handlePayElectricityModal(interaction);
    return;
  }

  if (customId.startsWith('modal_pay_fuel_')) {
    await handlePayFuelModal(interaction);
    return;
  }

  if (customId.startsWith('modal_pay_water_')) {
    await handlePayWaterModal(interaction);
    return;
  }
}

// ============================================
// Občiansky preukaz – manuálne údaje
// ============================================

async function handleCreateIdCardModal(interaction: ModalSubmitInteraction): Promise<void> {
  const guildId = interaction.guildId!;
  const userId = interaction.user.id;

  await interaction.deferReply({ ephemeral: true });

  const firstName = interaction.fields.getTextInputValue('firstName').trim();
  const lastName = interaction.fields.getTextInputValue('lastName').trim();
  const dateOfBirth = interaction.fields.getTextInputValue('dateOfBirth').trim();
  const robloxNick = interaction.fields.getTextInputValue('robloxNick').trim();

  // Validácia dátumu
  const dateRegex = /^\d{2}\.\d{2}\.\d{4}$/;
  if (!dateRegex.test(dateOfBirth)) {
    await interaction.editReply({ content: '❌ Neplatný formát dátumu. Použite DD.MM.YYYY.' });
    return;
  }

  try {
    // Vytvoriť bankový účet
    const accountId = generateIBAN();
    await BankAccount.create({
      accountId,
      serverId: guildId,
      ownerId: userId,
      ownerName: `${firstName} ${lastName}`,
      balance: 0,
      isMain: true,
    });

    // Vytvoriť hráča
    await Player.create({
      discordId: userId,
      serverId: guildId,
      firstName,
      lastName,
      dateOfBirth,
      robloxNick,
      mainBankAccountId: accountId,
    });

    // Zmeniť nickname
    try {
      const member = await interaction.guild?.members.fetch(userId);
      if (member) {
        await member.setNickname(`${firstName} ${lastName} | ${robloxNick}`);
      }
    } catch {
      // Nemá oprávnenie meniť nickname
    }

    // Log embed
    const guildConfig = await GuildConfig.findOne({ serverId: guildId });
    if (guildConfig?.channels?.doklady) {
      try {
        const logChannel = await interaction.guild?.channels.fetch(guildConfig.channels.doklady);
        if (logChannel?.isTextBased()) {
          const logEmbed = new EmbedBuilder()
            .setTitle('📋 Nový občiansky preukaz')
            .setColor(config.brandColor)
            .addFields(
              { name: 'Meno', value: `${firstName} ${lastName}`, inline: true },
              { name: 'Dátum narodenia', value: dateOfBirth, inline: true },
              { name: 'Roblox Nick', value: robloxNick, inline: true },
              { name: 'Discord', value: `<@${userId}>`, inline: true },
              { name: 'IBAN', value: accountId, inline: true },
            )
            .setTimestamp();
          await (logChannel as any).send({ embeds: [logEmbed] });
        }
      } catch {
        // Log kanál neexistuje
      }
    }

    await interaction.editReply({
      content: `✅ Občiansky preukaz bol úspešne vytvorený!\n**Meno:** ${firstName} ${lastName}\n**Dátum narodenia:** ${dateOfBirth}\n**Roblox:** ${robloxNick}\n**IBAN:** ${accountId}`,
    });
  } catch (error: any) {
    if (error.code === 11000) {
      await interaction.editReply({ content: '❌ Už máš vytvorený občiansky preukaz.' });
    } else {
      console.error('Chyba pri vytváraní OP:', error);
      await interaction.editReply({ content: '❌ Nastala chyba pri vytváraní občianskeho preukazu.' });
    }
  }
}

// ============================================
// Občiansky preukaz – náhodné údaje
// ============================================

async function handleRandomIdCardModal(interaction: ModalSubmitInteraction): Promise<void> {
  const guildId = interaction.guildId!;
  const userId = interaction.user.id;

  await interaction.deferReply({ ephemeral: true });

  const robloxNick = interaction.fields.getTextInputValue('robloxNick').trim();
  const { firstName, lastName } = generateRandomName();
  const dateOfBirth = generateRandomDateOfBirth();

  try {
    const accountId = generateIBAN();
    await BankAccount.create({
      accountId,
      serverId: guildId,
      ownerId: userId,
      ownerName: `${firstName} ${lastName}`,
      balance: 0,
      isMain: true,
    });

    await Player.create({
      discordId: userId,
      serverId: guildId,
      firstName,
      lastName,
      dateOfBirth,
      robloxNick,
      mainBankAccountId: accountId,
    });

    try {
      const member = await interaction.guild?.members.fetch(userId);
      if (member) {
        await member.setNickname(`${firstName} ${lastName} | ${robloxNick}`);
      }
    } catch {
      // Nemá oprávnenie
    }

    // Log
    const guildConfig = await GuildConfig.findOne({ serverId: guildId });
    if (guildConfig?.channels?.doklady) {
      try {
        const logChannel = await interaction.guild?.channels.fetch(guildConfig.channels.doklady);
        if (logChannel?.isTextBased()) {
          const logEmbed = new EmbedBuilder()
            .setTitle('📋 Nový občiansky preukaz (náhodné údaje)')
            .setColor(config.brandColor)
            .addFields(
              { name: 'Meno', value: `${firstName} ${lastName}`, inline: true },
              { name: 'Dátum narodenia', value: dateOfBirth, inline: true },
              { name: 'Roblox Nick', value: robloxNick, inline: true },
              { name: 'Discord', value: `<@${userId}>`, inline: true },
              { name: 'IBAN', value: accountId, inline: true },
            )
            .setTimestamp();
          await (logChannel as any).send({ embeds: [logEmbed] });
        }
      } catch {
        // Log kanál neexistuje
      }
    }

    await interaction.editReply({
      content: `✅ Občiansky preukaz bol úspešne vytvorený!\n**Meno:** ${firstName} ${lastName}\n**Dátum narodenia:** ${dateOfBirth}\n**Roblox:** ${robloxNick}\n**IBAN:** ${accountId}`,
    });
  } catch (error: any) {
    if (error.code === 11000) {
      await interaction.editReply({ content: '❌ Už máš vytvorený občiansky preukaz.' });
    } else {
      console.error('Chyba pri vytváraní OP:', error);
      await interaction.editReply({ content: '❌ Nastala chyba pri vytváraní občianskeho preukazu.' });
    }
  }
}

// ============================================
// Registrácia vozidla
// ============================================

async function handleRegisterVehicleModal(interaction: ModalSubmitInteraction): Promise<void> {
  const guildId = interaction.guildId!;
  const userId = interaction.user.id;

  await interaction.deferReply({ ephemeral: true });

  const player = await Player.findOne({ discordId: userId, serverId: guildId });
  if (!player) {
    await interaction.editReply({ content: '❌ Nemáš vytvorenú postavu.' });
    return;
  }

  const vehicleName = interaction.fields.getTextInputValue('vehicleName').trim();
  const vehicleType = interaction.fields.getTextInputValue('vehicleType').trim();
  const licensePlate = interaction.fields.getTextInputValue('licensePlate').trim().toUpperCase();
  const vehicleColor = interaction.fields.getTextInputValue('vehicleColor').trim();

  try {
    const vehicleId = generateId();
    await Vehicle.create({
      vehicleId,
      serverId: guildId,
      ownerId: userId,
      name: vehicleName,
      type: vehicleType,
      licensePlate,
      color: vehicleColor,
      isInGarage: false,
    });

    await interaction.editReply({
      content: `✅ Vozidlo bolo úspešne zaregistrované!\n**Názov:** ${vehicleName}\n**Typ:** ${vehicleType}\n**ŠPZ:** ${licensePlate}\n**Farba:** ${vehicleColor}`,
    });
  } catch (error: any) {
    if (error.code === 11000) {
      await interaction.editReply({ content: '❌ Vozidlo s touto ŠPZ už existuje.' });
    } else {
      console.error('Chyba pri registrácii vozidla:', error);
      await interaction.editReply({ content: '❌ Nastala chyba pri registrácii vozidla.' });
    }
  }
}

// ============================================
// Úprava registrácie vozidla
// ============================================

async function handleEditVehicleModal(interaction: ModalSubmitInteraction): Promise<void> {
  const guildId = interaction.guildId!;
  const userId = interaction.user.id;

  await interaction.deferReply({ ephemeral: true });

  const licensePlate = interaction.fields.getTextInputValue('licensePlate').trim().toUpperCase();
  const newName = interaction.fields.getTextInputValue('vehicleName')?.trim();
  const newType = interaction.fields.getTextInputValue('vehicleType')?.trim();
  const newColor = interaction.fields.getTextInputValue('vehicleColor')?.trim();

  const vehicle = await Vehicle.findOne({ serverId: guildId, ownerId: userId, licensePlate });
  if (!vehicle) {
    await interaction.editReply({ content: '❌ Vozidlo s touto ŠPZ nebolo nájdené alebo ti nepatrí.' });
    return;
  }

  if (newName) vehicle.name = newName;
  if (newType) vehicle.type = newType;
  if (newColor) vehicle.color = newColor;
  await vehicle.save();

  await interaction.editReply({
    content: `✅ Registrácia vozidla bola aktualizovaná!\n**Názov:** ${vehicle.name}\n**Typ:** ${vehicle.type}\n**ŠPZ:** ${vehicle.licensePlate}\n**Farba:** ${vehicle.color}`,
  });
}

// ============================================
// Platba za elektrinu
// ============================================

async function handlePayElectricityModal(interaction: ModalSubmitInteraction): Promise<void> {
  const guildId = interaction.guildId!;
  const userId = interaction.user.id;

  await interaction.deferReply({ ephemeral: true });

  const kwhStr = interaction.fields.getTextInputValue('kwh').trim();
  const kwh = parseFloat(kwhStr);

  if (isNaN(kwh) || kwh <= 0) {
    await interaction.editReply({ content: '❌ Neplatný počet kWh.' });
    return;
  }

  const player = await Player.findOne({ discordId: userId, serverId: guildId });
  if (!player) {
    await interaction.editReply({ content: '❌ Nemáš vytvorenú postavu.' });
    return;
  }

  const guildConfig = await GuildConfig.findOne({ serverId: guildId });
  const pricePerKwh = guildConfig?.prices?.electricity || 1;
  const totalPrice = kwh * pricePerKwh;

  const bankAccount = await BankAccount.findOne({ accountId: player.mainBankAccountId });
  if (!bankAccount || bankAccount.balance < totalPrice) {
    await interaction.editReply({ content: `❌ Nedostatok prostriedkov. Potrebuješ ${formatCurrency(totalPrice)}.` });
    return;
  }

  bankAccount.balance -= totalPrice;
  await bankAccount.save();

  // Pripísať na cieľový účet (ak je nastavený)
  if (guildConfig?.modules?.electricity?.targetAccountId) {
    const targetAccount = await BankAccount.findOne({ accountId: guildConfig.modules.electricity.targetAccountId });
    if (targetAccount) {
      targetAccount.balance += totalPrice;
      await targetAccount.save();
    }
  }

  await interaction.editReply({
    content: `✅ Platba za elektrinu bola úspešná!\n**Množstvo:** ${kwh} kWh\n**Cena za kWh:** ${formatCurrency(pricePerKwh)}\n**Celkom:** ${formatCurrency(totalPrice)}`,
  });
}

// ============================================
// Platba za palivo (po výbere typu v select menu)
// ============================================

async function handlePayFuelModal(interaction: ModalSubmitInteraction): Promise<void> {
  const guildId = interaction.guildId!;
  const userId = interaction.user.id;

  await interaction.deferReply({ ephemeral: true });

  const amountStr = interaction.fields.getTextInputValue('amount').trim();
  const amount = parseFloat(amountStr);
  // fuelType je uložený v customId: modal_pay_fuel_FUELTYPE
  const fuelType = interaction.customId.replace('modal_pay_fuel_', '');

  if (isNaN(amount) || amount <= 0) {
    await interaction.editReply({ content: '❌ Neplatné množstvo.' });
    return;
  }

  const player = await Player.findOne({ discordId: userId, serverId: guildId });
  if (!player) {
    await interaction.editReply({ content: '❌ Nemáš vytvorenú postavu.' });
    return;
  }

  const guildConfig = await GuildConfig.findOne({ serverId: guildId });
  const fuelPrices = guildConfig?.prices?.fuel || {};
  const pricePerUnit = (fuelPrices as any)[fuelType] || 1.5;
  const totalPrice = amount * pricePerUnit;

  const bankAccount = await BankAccount.findOne({ accountId: player.mainBankAccountId });
  if (!bankAccount || bankAccount.balance < totalPrice) {
    await interaction.editReply({ content: `❌ Nedostatok prostriedkov. Potrebuješ ${formatCurrency(totalPrice)}.` });
    return;
  }

  bankAccount.balance -= totalPrice;
  await bankAccount.save();

  if (guildConfig?.modules?.fuelStation?.targetAccountId) {
    const targetAccount = await BankAccount.findOne({ accountId: guildConfig.modules.fuelStation.targetAccountId });
    if (targetAccount) {
      targetAccount.balance += totalPrice;
      await targetAccount.save();
    }
  }

  const unit = fuelType === 'EV_CHARGING' ? 'kWh' : 'litrov';
  await interaction.editReply({
    content: `✅ Platba za palivo bola úspešná!\n**Typ:** ${fuelType}\n**Množstvo:** ${amount} ${unit}\n**Cena za jednotku:** ${formatCurrency(pricePerUnit)}\n**Celkom:** ${formatCurrency(totalPrice)}`,
  });
}

// ============================================
// Platba za vodu (po výbere typu v select menu)
// ============================================

async function handlePayWaterModal(interaction: ModalSubmitInteraction): Promise<void> {
  const guildId = interaction.guildId!;
  const userId = interaction.user.id;

  await interaction.deferReply({ ephemeral: true });

  const amountStr = interaction.fields.getTextInputValue('amount').trim();
  const amount = parseFloat(amountStr);
  const waterType = interaction.customId.replace('modal_pay_water_', '');

  if (isNaN(amount) || amount <= 0) {
    await interaction.editReply({ content: '❌ Neplatné množstvo.' });
    return;
  }

  const player = await Player.findOne({ discordId: userId, serverId: guildId });
  if (!player) {
    await interaction.editReply({ content: '❌ Nemáš vytvorenú postavu.' });
    return;
  }

  const guildConfig = await GuildConfig.findOne({ serverId: guildId });
  const waterPrices = guildConfig?.prices?.water || {};
  const pricePerUnit = (waterPrices as any)[waterType] || 8.2;
  const totalPrice = amount * pricePerUnit;

  const bankAccount = await BankAccount.findOne({ accountId: player.mainBankAccountId });
  if (!bankAccount || bankAccount.balance < totalPrice) {
    await interaction.editReply({ content: `❌ Nedostatok prostriedkov. Potrebuješ ${formatCurrency(totalPrice)}.` });
    return;
  }

  bankAccount.balance -= totalPrice;
  await bankAccount.save();

  if (guildConfig?.modules?.waterCompany?.targetAccountId) {
    const targetAccount = await BankAccount.findOne({ accountId: guildConfig.modules.waterCompany.targetAccountId });
    if (targetAccount) {
      targetAccount.balance += totalPrice;
      await targetAccount.save();
    }
  }

  await interaction.editReply({
    content: `✅ Platba za vodu bola úspešná!\n**Typ:** ${waterType}\n**Množstvo:** ${amount}\n**Cena za jednotku:** ${formatCurrency(pricePerUnit)}\n**Celkom:** ${formatCurrency(totalPrice)}`,
  });
}
