import { ChatInputCommandInteraction } from 'discord.js';
import { BotCommand } from '../../client';
import { Vehicle } from '../../models';

export const admin_garaz_pridat: BotCommand = {
  data: {
    name: 'admin_garaz_pridat',
    description: '🚗 Admin: Pridá vozidlo do garáže',
    defaultMemberPermissions: 'Administrator',
    options: [
      { name: 'hrac', type: 6, description: 'Hráč', required: true },
      { name: 'nazov', type: 3, description: 'Názov vozidla', required: true },
      { name: 'typ', type: 3, description: 'Typ vozidla', required: true },
      { name: 'farba', type: 3, description: 'Farba', required: false },
    ],
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const hrac = interaction.options.getUser('hrac');
    const nazov = interaction.options.getString('nazov');
    const typ = interaction.options.getString('typ');
    const farba = interaction.options.getString('farba');

    if (!hrac || !nazov || !typ) {
      await interaction.reply({ content: '❌ Musíš uviesť hráča, názov a typ.', ephemeral: true });
      return;
    }

    const guildId = interaction.guildId!;
    const licensePlate = `GA${Date.now().toString(36).toUpperCase()}`;

    await Vehicle.create({
      vehicleId: `V-${Date.now()}`,
      serverId: guildId,
      ownerId: hrac.id,
      name: nazov,
      type: typ,
      licensePlate,
      color: farba || 'Neuvedená',
      isInGarage: true,
    });

    await interaction.reply({ content: `✅ Vozidlo **${nazov}** bolo pridané do garáže.` });
  },
};

export const admin_garaz_odobrat: BotCommand = {
  data: {
    name: 'admin_garaz_odobrat',
    description: '🚗 Admin: Odoberie vozidlo z garáže',
    defaultMemberPermissions: 'Administrator',
    options: [
      { name: 'spz', type: 3, description: 'ŠPZ', required: true },
    ],
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const spz = interaction.options.getString('spz');

    if (!spz) {
      await interaction.reply({ content: '❌ Musíš uviesť ŠPZ.', ephemeral: true });
      return;
    }

    const vehicle = await Vehicle.findOne({ licensePlate: spz.toUpperCase() });
    if (!vehicle) {
      await interaction.reply({ content: '❌ Vozidlo neexistuje.', ephemeral: true });
      return;
    }

    vehicle.isInGarage = false;
    await vehicle.save();

    await interaction.reply({ content: `✅ Vozidlo **${spz}** bolo odobraté z garáže.` });
  },
};
