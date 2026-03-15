// ============================================
// CodePRO RP System - Select Menu Interaction Handler
// ============================================

import {
  StringSelectMenuInteraction,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  ActionRowBuilder,
  ModalActionRowComponentBuilder,
} from 'discord.js';

/**
 * Hlavný router pre select menu interakcie
 */
export async function handleSelectMenuInteraction(interaction: StringSelectMenuInteraction): Promise<void> {
  const customId = interaction.customId;

  if (customId === 'select_fuel_type') {
    await handleFuelTypeSelect(interaction);
    return;
  }

  if (customId === 'select_water_type') {
    await handleWaterTypeSelect(interaction);
    return;
  }
}

// ============================================
// Výber typu paliva → otvorí modal pre množstvo
// ============================================

async function handleFuelTypeSelect(interaction: StringSelectMenuInteraction): Promise<void> {
  const fuelType = interaction.values[0];

  const unit = fuelType === 'EV_CHARGING' ? 'kWh' : 'litrov';

  const modal = new ModalBuilder()
    .setCustomId(`modal_pay_fuel_${fuelType}`)
    .setTitle('Množstvo paliva');

  const amountInput = new TextInputBuilder()
    .setCustomId('amount')
    .setLabel(`Počet ${unit}`)
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder('50');

  modal.addComponents(
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(amountInput),
  );

  await interaction.showModal(modal);
}

// ============================================
// Výber typu vody → otvorí modal pre množstvo
// ============================================

async function handleWaterTypeSelect(interaction: StringSelectMenuInteraction): Promise<void> {
  const waterType = interaction.values[0];

  const isLiter = waterType.includes('LITER');
  const unit = isLiter ? 'litrov' : 'm³';

  const modal = new ModalBuilder()
    .setCustomId(`modal_pay_water_${waterType}`)
    .setTitle('Množstvo vody');

  const amountInput = new TextInputBuilder()
    .setCustomId('amount')
    .setLabel(`Počet ${unit}`)
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setPlaceholder(isLiter ? '1000' : '10');

  modal.addComponents(
    new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(amountInput),
  );

  await interaction.showModal(modal);
}
