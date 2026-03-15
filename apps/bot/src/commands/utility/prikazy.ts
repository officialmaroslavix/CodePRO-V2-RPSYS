pps/bot/src/commands/utility/prikazy.ts</path>
<parameter name="content">
import { ChatInputCommandInteraction, EmbedBuilder, Collection } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';

export const prikazy: BotCommand = {
  data: {
    name: 'prikazy',
    description: '📋 Zobrazí zoznam všetkých príkazov',
    description_localizations: {
      'en-US': '📋 Shows list of all commands',
    },
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const commands = (interaction.client as any).commands as Collection<string, BotCommand>;
    
    const categories: Record<string, string[]> = {
      '⚙️ Utility': [],
      '📋 Doklady': [],
      '🚗 Vozidlá': [],
      '🏦 Banka': [],
      '💰 Ekonomika': [],
      '🚔 Polícia': [],
      '🏥 Zdravotníci': [],
      '🎰 Hazard': [],
      '⚔️ Výroba': [],
      '🌿 Pestiareň': [],
      '👮 Admin': [],
      '❓ Ostatné': [],
    };

    commands.forEach((cmd) => {
      const name = cmd.data?.name || 'unknown';
      if (name.startsWith('admin_')) categories['👮 Admin'].push(`/${name}`);
      else if (name.includes('vozidlo') || name === 'moje_vozidla') categories['🚗 Vozidlá'].push(`/${name}`);
      else if (name.includes('doklad') || name === 'moje_doklady') categories['📋 Doklady'].push(`/${name}`);
      else if (name.includes('peniaze') || name.includes('penazenka') || name.includes('fakturu') || name.includes('ucet')) categories['🏦 Banka'].push(`/${name}`);
      else if (name.includes('pokuta') || name.includes('trest') || name.includes('blacklist')) categories['🚔 Polícia'].push(`/${name}`);
      else if (name.includes('pacient')) categories['🏥 Zdravotníci'].push(`/${name}`);
      else if (name.includes('blackjack') || name.includes('automat') || name.includes('dostih')) categories['🎰 Hazard'].push(`/${name}`);
      else if (name.includes('bombu') || name.includes('zbran') || name.includes('vyrobna')) categories['⚔️ Výroba'].push(`/${name}`);
      else if (name.includes('pestiaren') || name.includes('zasadit')) categories['🌿 Pestiareň'].push(`/${name}`);
      else if (name === 'ping' || name === 'prikazy' || name === 'reload') categories['⚙️ Utility'].push(`/${name}`);
      else categories['❓ Ostatné'].push(`/${name}`);
    });

    const embed = new EmbedBuilder()
      .setTitle('📋 Zoznam príkazov')
      .setColor(config.brandColor)
      .setFooter({ text: `CodePRO RP System | ${commands.size} príkazov` });

    for (const [category, cmds] of Object.entries(categories)) {
      if (cmds.length > 0) {
        embed.addFields({ name: category, value: cmds.join('\n'), inline: false });
      }
    }

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
};
