
import { ChatInputCommandInteraction, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';

export const ticket_panel: BotCommand = {
  data: {
    name: 'ticket_panel',
    description: '🎫 Vytvorí ticket panel',
    description_localizations: {
      'en-US': '🎫 Creates ticket panel',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const member = await interaction.guild?.members.fetch(interaction.user.id);
    const isAdmin = member?.permissions.has('Administrator') || config.adminIds.includes(interaction.user.id);
    
    if (!isAdmin) {
      await interaction.reply({ content: '❌ Nemáš oprávnenie.', ephemeral: true });
      return;
    }

    const embed = new EmbedBuilder()
      .setTitle('🎫 Vytvoriť ticket')
      .setColor(config.brandColor)
      .setDescription('Vyber kategóriu ticketu:')
      .addFields(
        { name: '💰 Podpora', value: 'Finančná podpora, problémy s účtom', inline: false },
        { name: '🚔 Polícia', value: 'Policajné záležitosti', inline: false },
        { name: '🏥 Zdravotníci', value: 'Zdravotnícke záležitosti', inline: false },
        { name: '🔧 Technická podpora', value: 'Problémy s botom', inline: false },
      )
      .setFooter({ text: 'CodePRO RP System' })
      .setTimestamp();

    const row = new ActionRowBuilder<ButtonBuilder>()
      .addComponents(
        new ButtonBuilder().setCustomId('create_ticket_podpora').setLabel('💰 Podpora').setStyle(ButtonStyle.Primary),
        new ButtonBuilder().setCustomId('create_ticket_policia').setLabel('🚔 Polícia').setStyle(ButtonStyle.Danger),
        new ButtonBuilder().setCustomId('create_ticket_zdravotnici').setLabel('🏥 Zdravotníci').setStyle(ButtonStyle.Success),
        new ButtonBuilder().setCustomId('create_ticket_technicka').setLabel('🔧 Technická').setStyle(ButtonStyle.Secondary),
      );

    await interaction.reply({ embeds: [embed], components: [row] });
  },
};

