import { REST, Routes } from 'discord.js';
import { config } from './config';
import * as path from 'path';
import * as fs from 'fs';

async function deployCommands() {
  const commands: any[] = [];
  
  const commandsDir = path.join(__dirname, 'commands');
  
  function loadCommandsRecursive(dir: string) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        loadCommandsRecursive(filePath);
      } else if (file.endsWith('.ts') || file.endsWith('.js')) {
        if (file === 'index.ts' || file === 'index.js') continue;
        
        const command = require(filePath);
        if (command.data) {
          commands.push(command.data);
          console.log(`📝 Loaded: ${command.data.name}`);
        }
      }
    }
  }
  
  loadCommandsRecursive(commandsDir);
  
  const rest = new REST({ version: '10' }).setToken(config.token);
  
  try {
    console.log(`🚀 Deploying ${commands.length} commands...`);
    
    await rest.put(
      Routes.applicationCommands(config.clientId),
      { body: commands }
    );
    
    console.log('✅ Commands deployed successfully!');
  } catch (error) {
    console.error('❌ Error deploying commands:', error);
  }
}

deployCommands();
