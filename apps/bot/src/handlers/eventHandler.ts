// ============================================
// CodePRO RP System - Event Handler
// Spracováva Discord eventy (interakcie, ready, guild join/leave)
// ============================================

import { Events, Interaction, ChatInputCommandInteraction } from 'discord.js';
import { BotClient } from '../client';
import { config } from '../config';
import { GuildConfig, License } from '../models';
import { LicenseType, LicenseStatus } from '@codepro/shared';
import { handleButtonInteraction } from './buttonHandler';
import { handleModalInteraction } from './modalHandler';
import { handleSelectMenuInteraction } from './selectMenuHandler';

/**
 * Zaregistruje všetky event listenery
 */
export function registerEvents(client: BotClient): void {
  // ---- Ready event ----
  client.once(Events.ClientReady, (readyClient) => {
    console.log(`✅ Bot prihlásený ako ${readyClient.user.tag}`);
    console.log(`📊 Servery: ${readyClient.guilds.cache.size}`);
    console.log(`🔗 Invite: https://discord.com/api/oauth2/authorize?client_id=${config.clientId}&permissions=8&scope=bot%20applications.commands`);
  });

  // ---- Interaction Create ----
  client.on(Events.InteractionCreate, async (interaction: Interaction) => {
    try {
      // Slash commands
      if (interaction.isChatInputCommand()) {
        await handleSlashCommand(client, interaction);
        return;
      }

      // Button interactions
      if (interaction.isButton()) {
        await handleButtonInteraction(interaction);
        return;
      }

      // Modal submissions
      if (interaction.isModalSubmit()) {
        await handleModalInteraction(interaction);
        return;
      }

      // Select menu interactions
      if (interaction.isStringSelectMenu()) {
        await handleSelectMenuInteraction(interaction);
        return;
      }
    } catch (error) {
      console.error('❌ Chyba pri spracovaní interakcie:', error);

      // Pokúsiť sa odpovedať s chybou
      try {
        if (interaction.isRepliable()) {
          const errorMsg = '❌ Nastala neočakávaná chyba. Skúste to znova neskôr.';
          if (interaction.replied || interaction.deferred) {
            await interaction.followUp({ content: errorMsg, ephemeral: true });
          } else {
            await interaction.reply({ content: errorMsg, ephemeral: true });
          }
        }
      } catch {
        // Ignorovať chybu pri odpovedaní
      }
    }
  });

  // ---- Guild Create (bot pridaný na server) ----
  client.on(Events.GuildCreate, async (guild) => {
    console.log(`📥 Bot pridaný na server: ${guild.name} (${guild.id})`);

    try {
      // Vytvoriť default GuildConfig ak neexistuje
      const existing = await GuildConfig.findOne({ serverId: guild.id });
      if (!existing) {
        await GuildConfig.create({
          serverId: guild.id,
          serverName: guild.name,
          serverIcon: guild.iconURL() || undefined,
        });
        console.log(`📝 Vytvorená konfigurácia pre server ${guild.name}`);
      }

      // Vytvoriť BASIC licenciu ak neexistuje
      const existingLicense = await License.findOne({ serverId: guild.id });
      if (!existingLicense) {
        await License.create({
          serverId: guild.id,
          type: LicenseType.BASIC,
          status: LicenseStatus.ACTIVE,
        });
        console.log(`🔑 Vytvorená BASIC licencia pre server ${guild.name}`);
      }
    } catch (error) {
      console.error(`❌ Chyba pri vytváraní konfigurácie pre server ${guild.name}:`, error);
    }
  });

  // ---- Guild Delete (bot odstránený zo servera) ----
  client.on(Events.GuildDelete, (guild) => {
    console.log(`📤 Bot odstránený zo servera: ${guild.name} (${guild.id})`);
  });
}

/**
 * Spracuje slash command interakciu
 */
async function handleSlashCommand(client: BotClient, interaction: ChatInputCommandInteraction): Promise<void> {
  const command = client.commands.get(interaction.commandName);

  if (!command) {
    await interaction.reply({
      content: '❌ Neznámy príkaz.',
      ephemeral: true,
    });
    return;
  }

  await command.execute(interaction);
}
