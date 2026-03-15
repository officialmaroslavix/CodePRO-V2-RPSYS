// ============================================
// CodePRO RP System - Command Handler
// Dynamicky načíta všetky command súbory z commands/ priečinka
// ============================================

import fs from 'fs';
import path from 'path';
import { BotClient, BotCommand } from '../client';

/**
 * Rekurzívne načíta všetky .ts/.js súbory z priečinka
 */
function getCommandFiles(dir: string): string[] {
  const files: string[] = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...getCommandFiles(fullPath));
    } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.js')) {
      // Preskočiť index súbory
      if (entry.name === 'index.ts' || entry.name === 'index.js') continue;
      files.push(fullPath);
    }
  }

  return files;
}

/**
 * Načíta a zaregistruje všetky commands do klienta
 */
export async function loadCommands(client: BotClient): Promise<void> {
  const commandsDir = path.join(__dirname, '..', 'commands');

  if (!fs.existsSync(commandsDir)) {
    console.warn('⚠️  Commands priečinok neexistuje:', commandsDir);
    return;
  }

  const commandFiles = getCommandFiles(commandsDir);
  let loaded = 0;

  for (const file of commandFiles) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const commandModule = require(file);
      const command: BotCommand = commandModule.default || commandModule;

      if (command?.data && typeof command?.execute === 'function') {
        const commandName = command.data.name;
        client.commands.set(commandName, command);
        loaded++;
      } else {
        console.warn(`⚠️  Command súbor ${file} nemá správny formát (data + execute).`);
      }
    } catch (error) {
      console.error(`❌ Chyba pri načítaní command súboru ${file}:`, error);
    }
  }

  console.log(`✅ Načítaných ${loaded} commands.`);
}
