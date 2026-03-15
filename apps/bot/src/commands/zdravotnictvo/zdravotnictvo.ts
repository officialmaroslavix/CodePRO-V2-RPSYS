import { ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../client';
import { config } from '../../config';
import { Player, MedicalRecord } from '../../models';
import { generateId } from '@codepro/shared';

export const spis_o_pacientovi: BotCommand = {
  data: {
    name: 'spis_o_pacientovi',
    description: '🏥 Zobrazí zdravotný spis pacienta',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const patient = interaction.options.getUser('pacient');
    const guildId = interaction.guildId!;

    if (!patient) {
      await interaction.reply({ content: '❌ Musíš uviesť pacienta.', ephemeral: true });
      return;
    }

    const player = await Player.findOne({ discordId: patient.id, serverId: guildId });
    if (!player) {
      await interaction.reply({ content: '❌ Pacient nemá vytvorenú postavu.', ephemeral: true });
      return;
    }

    const medicalRecord = await MedicalRecord.findOne({ playerId: patient.id, serverId: guildId });

    const embed = new EmbedBuilder()
      .setTitle('🏥 Zdravotný spis')
      .setColor(config.brandColor)
      .addFields(
        { name: 'Meno', value: `${player.firstName} ${player.lastName}`, inline: true },
        { name: 'Dátum narodenia', value: player.dateOfBirth, inline: true },
      );

    if (medicalRecord) {
      embed.addFields(
        { name: 'Krvná skupina', value: medicalRecord.bloodType, inline: true },
        { name: 'Alergie', value: medicalRecord.allergies.length > 0 ? medicalRecord.allergies.join(', ') : 'Žiadne', inline: true },
        { name: 'Lieky', value: medicalRecord.medications.length > 0 ? medicalRecord.medications.join(', ') : 'Žiadne', inline: true },
        { name: 'Diagnózy', value: medicalRecord.conditions.length > 0 ? medicalRecord.conditions.join(', ') : 'Žiadne', inline: true },
      );
    } else {
      embed.addFields({ name: 'Záznam', value: 'Žiadny záznam', inline: true });
    }

    embed.setFooter({ text: 'CodePRO RP System' }).setTimestamp();
    await interaction.reply({ embeds: [embed] });
  },
};

export const zapis_o_pacientovi: BotCommand = {
  data: {
    name: 'zapis_o_pacientovi',
    description: '🏥 Vytvorí zdravotný záznam',
  },
  async execute(interaction: ChatInputCommandInteraction) {
    const member = await interaction.guild?.members.fetch(interaction.user.id);
    const isMedic = member?.roles.cache.some(r => r.name.toLowerCase().includes('medic') || r.name.toLowerCase().includes('doctor'));

    if (!isMedic) {
      await interaction.reply({ content: '❌ Nemáš oprávnenie vytvárať zdravotné záznamy.', ephemeral: true });
      return;
    }

    const patient = interaction.options.getUser('pacient');
    const bloodType = interaction.options.getString('krvna_skupina');
    const allergy = interaction.options.getString('alergia');
    const medication = interaction.options.getString('liek');
    const condition = interaction.options.getString('diagnoza');

    if (!patient) {
      await interaction.reply({ content: '❌ Musíš uviesť pacienta.', ephemeral: true });
      return;
    }

    const guildId = interaction.guildId!;
    let medicalRecord = await MedicalRecord.findOne({ playerId: patient.id, serverId: guildId });

    if (!medicalRecord) {
      medicalRecord = new MedicalRecord({
        playerId: patient.id,
        serverId: guildId,
        bloodType: bloodType || 'Unknown',
        allergies: [],
        medications: [],
        conditions: [],
      });
    }

    if (bloodType) medicalRecord.bloodType = bloodType;
    if (allergy) medicalRecord.allergies.push(allergy);
    if (medication) medicalRecord.medications.push(medication);
    if (condition) medicalRecord.conditions.push(condition);
    medicalRecord.lastVisit = new Date();

    await medicalRecord.save();

    await interaction.reply({ content: `✅ Zdravotný záznam pre <@${patient.id}> bol aktualizovaný.` });
  },
};
