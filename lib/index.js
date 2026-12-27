import './Utils/long-safe.js';
import makeWASocket from './Socket/index.js';
import chalk from 'chalk';

const CYAN = chalk.hex('#00c2ff');
const CYAN_BOLD = chalk.hex('#00c2ff').bold;
const GRAY = chalk.gray;
const DIM = chalk.dim;
const WHITE = chalk.white.bold;
const GREEN = chalk.hex('#00ff88').bold;
const YELLOW = chalk.hex('#ffd700').bold;

const banner = `
${CYAN('╔══════════════════════════════════════════════════════════╗')}
${CYAN('║')}                                                          ${CYAN('║')}
${CYAN('║')}   ${CYAN_BOLD('Reymond New eraV2 bau')}   ${CYAN('║')}
${CYAN('║')}   ${CYAN_BOLD('Reymond ange hati hati update 27 Desember')}   ${CYAN('║')}
${CYAN('║')}                                                          ${CYAN('║')}
${CYAN('╠══════════════════════════════════════════════════════════╣')}
${CYAN('║')}   ${WHITE('Reymond suka janda update 27 Desember')} ${DIM('·')} ${GREEN('Reymond NewV2')} ${YELLOW('27 Desember')}     ${CYAN('║')}
${CYAN('║')}   ${GRAY('A Baileys-based WhatsApp Web library')}                ${CYAN('║')}
${CYAN('╚══════════════════════════════════════════════════════════╝')}
`;

console.log(banner);

console.log(
  `${GRAY('Stay updated with the latest Reymond news update 27 Desember:')}`
);
console.log(`${CYAN('→')} ${chalk.cyan.underline('https://whatsapp.com/channel/0029VbDfQ4j5K3zcqZ2gjy1f')}\n`);

console.log(`${DIM('──────────────────────────────────────────────────────────')}\n`);

export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export * from './Builder/ButtonV2.js';
export * from './Builder/CarouselV2.js';
export * from './Builder/ViewOnceAndEphemeral.js';
export * from './Builder/PollV2V3.js';
export * from './Builder/InteractiveV2.js';

export * from './Builder/AIRich.js';
export * from './Builder/GroupManager.js';
export * from './Builder/VCard.js';
export * from './Builder/MenuBuilder.js';
export { makeWASocket };
export default makeWASocket;
