import { Router, Request, Response } from 'express';

const router = Router();

const guildConfigs: any[] = [];

router.get('/', (req: Request, res: Response) => {
  res.json({ success: true, guilds: guildConfigs });
});

router.get('/:guildId', (req: Request, res: Response) => {
  const { guildId } = req.params;
  const config = guildConfigs.find(g => g.serverId === guildId);
  
  if (!config) {
    return res.status(404).json({ success: false, error: 'Guild not found' });
  }
  
  res.json({ success: true, config });
});

router.post('/:guildId', (req: Request, res: Response) => {
  const { guildId } = req.params;
  const config = req.body;
  
  const existingIndex = guildConfigs.findIndex(g => g.serverId === guildId);
  
  if (existingIndex >= 0) {
    guildConfigs[existingIndex] = { ...config, serverId: guildId };
  } else {
    guildConfigs.push({ ...config, serverId: guildId });
  }
  
  res.json({ success: true });
});

router.put('/:guildId', (req: Request, res: Response) => {
  const { guildId } = req.params;
  const updates = req.body;
  
  const index = guildConfigs.findIndex(g => g.serverId === guildId);
  
  if (index < 0) {
    return res.status(404).json({ success: false, error: 'Guild not found' });
  }
  
  guildConfigs[index] = { ...guildConfigs[index], ...updates };
  
  res.json({ success: true, config: guildConfigs[index] });
});

export default router;
