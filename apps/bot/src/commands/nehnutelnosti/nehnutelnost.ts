
import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, Property } from '../../models';

export const list_vlastnictva: BotCommand = {
  data: {
    name: 'list_vlastnictva',
    description: '🏠 Výpis z listu vlastníctva',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const userId = interaction.user.id;
    const guildId = interaction.guildId!;

    const player = await Player.findOne({ discordId: userId, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Nemáš vytvorenú postavu.', ephemeral: true });
      return;
    }

    const properties = await Property.find({ ownerId: userId, serverId: guildId });

    const embed = new EmbedBuilder()
      .setTitle('🏠 List vlastníctva')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Meno', value: `${player.firstName} ${player.lastName}`, inline: true },
        { name: 'Počet nehnuteľností', value: `${properties.length}`, inline: true },
      );

    if (properties.length > 0) {
      const propText = properties.map(p => `• ${p.type}: ${p.address}`).join('\n');
      embed.addFields({ name: 'Nehnuteľnosti', value: propText, inline: false });
    } else {
      embed.addFields({ name: 'Nehnuteľnosti', value: 'Žiadne nehnuteľnosti', inline: false });
    }

    embed.setFooter({ text: 'CodePRO RP System' }).setTimestamp();
    await interaction.reply({ embeds: [embed] });
  },
};

export const prepis_nehnutelnosti: BotCommand = {
  data: {
    name: 'prepis_nehnutelnosti',
    description: '🏠 Prepíše nehnuteľnosť na iného hráča',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const member = await interaction.guild?.members.fetch(interaction.user.id);
    const isAdmin = member?.permissions.has('Administrator');

    if (!isAdmin) {
      await interaction.reply({ content: '❌ Nemáš oprávnenie.', ephemeral: true });
      return;
    }

    const propertyId = interaction.options.getString('id');
    const newOwner = interaction.options.getString('hrac');

    if (!propertyId || !newOwner) {
      await interaction.reply({ content: '❌ Musíš uviesť ID nehnuteľnosti a nového vlastníka.', ephemeral: true });
      return;
    }

    const targetId = newOwner.replace(/[<@!>]/g, '');
    const guildId = interaction.guildId!;

    const property = await Property.findOne({ propertyId, serverId: guildId });
    if (!property) {
      await interaction.reply({ content: '❌ Nehnuteľnosť neexistuje.', ephemeral: true });
      return;
    }

    property.ownerId = targetId;
    await property.save();

    await interaction.reply({ content: `✅ Nehnuteľnosť bola prepsaná na <@${targetId}>` });
  },
};

export const vyhladat_v_portali: BotCommand = {
  data: {
    name: 'vyhladat_v_portali',
    description: '🔍 Vyhľadá nehnuteľnosť v katastri',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const address = interaction.options.getString('adresa');

    if (!address) {
      await interaction.reply({ content: '❌ Musíš uviesť adresu.', ephemeral: true });
      return;
    }

    const properties = await Property.find({ address: { $regex: address, $options: 'i' } });

    const embed = new EmbedBuilder()
      .setTitle('🔍 Výsledky vyhľadávania')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Nájdených', value: `${properties.length}`, inline: true },
      );

    if (properties.length > 0) {
      const propText = properties.map(p => `• ${p.type}: ${p.address} (${p.propertyId})`).join('\n');
      embed.addFields({ name: 'Nehnuteľnosti', value: propText, inline: false });
    } else {
      embed.addFields({ name: 'Výsledok', value: 'Žiadne nehnuteľnosti sa nenašli', inline: false });
    }

    embed.setFooter({ text: 'CodePRO RP System' }).setTimestamp();
    await interaction.reply({ embeds: [embed] });
  },
};

