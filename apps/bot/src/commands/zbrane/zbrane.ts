import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, Weapon } from '../../models';
import { generateId } from '@codepro/shared';

export const moje_zbrane: BotCommand = {
  data: {
    name: 'moje_zbrane',
    description: '🔫 Zobrazí tvoje zbrane',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;

    const weapons = await Weapon.find({ ownerId: userId, serverId: guildId });

    const embed = new EmbedBuilder()
      .setTitle('🔫 Tvoje zbrane')
      .setColor(config.brandColor)
      .addFields({ name: 'Počet zbraní', value: `${weapons.length}`, inline: true });

    if (weapons.length > 0) {
      const weaponText = weapons.map(w => `• ${w.type}: ${w.name} (S/N: ${w.serialNumber})`).join('\n');
      embed.addFields({ name: 'Zbrane', value: weaponText, inline: false });
    } else {
      embed.addFields({ name: 'Zbrane', value: 'Žiadne zbrane', inline: false });
    }

    embed.setFooter({ text: 'CodePRO RP System' }).setTimestamp();
    await interaction.reply({ embeds: [embed] });
  },
};

export const zaregistrovat_zbran: BotCommand = {
  data: {
    name: 'zaregistrovat_zbran',
    description: '🔫 Zaregistruje zbraň',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;

    const player = await Player.findOne({ discordId: userId, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Nemáš vytvorenú postavu.', ephemeral: true });
      return;
    }

    const weaponType = interaction.options.getString('typ');
    const weaponName = interaction.options.getString('nazov');

    if (!weaponType || !weaponName) {
      await interaction.reply({ content: '❌ Musíš uviesť typ a názov zbrane.', ephemeral: true });
      return;
    }

    const weaponId = generateId();
    const serialNumber = `SN-${Date.now().toString(36).toUpperCase()}`;

    await Weapon.create({
      weaponId,
      serverId: guildId,
      ownerId: userId,
      type: weaponType,
      name: weaponName,
      serialNumber,
    });

    await interaction.reply({ content: `✅ Zbraň bola zaregistrovaná!\n**Typ:** ${weaponType}\n**Názov:** ${weaponName}\n**Sériové číslo:** ${serialNumber}` });
  },
};

export const odstranit_registraciu_zbrane: BotCommand = {
  data: {
    name: 'odstranit_registraciu_zbrane',
    description: '🔫 Odstráni registráciu zbrane',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const serialNumber = interaction.options.getString('seriove_cislo');
    const guildId = interaction.guildId!;

    if (!serialNumber) {
      await interaction.reply({ content: '❌ Musíš uviesť sériové číslo.', ephemeral: true });
      return;
    }

    const weapon = await Weapon.findOne({ serialNumber, serverId: guildId });
    if (!weapon) {
      await interaction.reply({ content: '❌ Zbraň s týmto sériovým číslom neexistuje.', ephemeral: true });
      return;
    }

    await weapon.deleteOne();
    await interaction.reply({ content: `✅ Registrácia zbrane ${serialNumber} bola odstránená.` });
  },
};
