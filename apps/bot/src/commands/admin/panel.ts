import { ChatInputCommandInteraction, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { GuildConfig } from '../../models';

export const admin_panel: BotCommand = {
  data: {
    name: 'admin_panel',
    description: '👑 Odošle konfiguračný panel na server',
    description_localizations: {
      'en-US': '👑 Send configuration panel to server',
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

    const embed = new EmbedBuilder()
      .setTitle('⚙️ CodePRO RP - Konfigurácia')
      .setColor(config.brandColor)
      .setDescription('Tu môžeš nastaviť všetky moduly bota na svojom serveri.')
      .addFields(
        { name: '📋 Doklady', value: 'Nastavenie kanála pre logy dokladov', inline: true },
        { name: '🏦 Banka', value: 'Nastavenie bankových kanálov', inline: true },
        { name: '⚡ Ekonomika', value: 'Nastavenie cien a účtov', inline: true },
        { name: '🎫 Tickety', value: 'Nastavenie ticket systému', inline: true },
        { name: '🚔 Polícia', value: 'Nastavenie polície a pokút', inline: true },
        { name: '🌐 Jazyk', value: 'Zmeniť jazyk bota', inline: true },
      )
      .setFooter({ text: 'CodePRO RP System' })
      .setTimestamp();

    const row1 = new ActionRowBuilder<ButtonBuilder>()
      .addComponents(
        new ButtonBuilder().setCustomId('panel_doklady').setLabel('📋 Doklady').setStyle(ButtonStyle.Primary),
        new ButtonBuilder().setCustomId('panel_banka').setLabel('🏦 Banka').setStyle(ButtonStyle.Primary),
        new ButtonBuilder().setCustomId('panel_ekonomika').setLabel('⚡ Ekonomika').setStyle(ButtonStyle.Primary),
      );

    const row2 = new ActionRowBuilder<ButtonBuilder>()
      .addComponents(
        new ButtonBuilder().setCustomId('panel_ticket').setLabel('🎫 Tickety').setStyle(ButtonStyle.Secondary),
        new ButtonBuilder().setCustomId('panel_policia').setLabel('🚔 Polícia').setStyle(ButtonStyle.Secondary),
        new ButtonBuilder().setCustomId('panel_jazyk').setLabel('🌐 Jazyk').setStyle(ButtonStyle.Secondary),
      );

    await interaction.reply({ embeds: [embed], components: [row1, row2] });
  },
};
