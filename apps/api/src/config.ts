pps/api/src/config.ts</path>
<parameter name="content">// ============================================
// CodePRO RP System - API Configuration
// ============================================

interface Config {
  port: number;
  mongoUri: string;
  jwtSecret: string;
  discordClientId: string;
  discordClientSecret: string;
  discordRedirectUri: string;
  frontendUrl: string;
}

function validateConfig(): Config {
  const port = parseInt(process.env.API_PORT || '3001', 10);
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/codepro';
  const jwtSecret = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
  const discordClientId = process.env.DISCORD_CLIENT_ID || '';
  const discordClientSecret = process.env.DISCORD_CLIENT_SECRET || '';
  const discordRedirectUri = process.env.DISCORD_REDIRECT_URI || 'http://localhost:3000/api/auth/callback';
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

  return {
    port,
    mongoUri,
    jwtSecret,
    discordClientId,
    discordClientSecret,
    discordRedirectUri,
    frontendUrl,
  };
}

export const config = validateConfig();
