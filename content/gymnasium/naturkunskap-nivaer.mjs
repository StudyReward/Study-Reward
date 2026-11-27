// Naturkunskap – nivåvarianter (Gy25).
//
// 1b har egna kapitel i naturkunskap-1b.mjs. De fyra kortare kurserna använder
// tre kapitel var ur samma bank: 1b1 + 1b2 bildar tillsammans 1b, och 1a1 + 1a2
// är yrkesprogrammens variant med samma ämnesinnehåll.

import { naturkunskap1b } from './naturkunskap-1b.mjs';

const ekologi = naturkunskap1b['ekologi-och-hallbar-utveckling'];
const cellen = naturkunskap1b['cellen-arv-och-evolution'];
const kroppen = naturkunskap1b['kroppen-halsa-och-sjukdom'];
const energi = naturkunskap1b['energi-och-klimat'];
const resurser = naturkunskap1b['resurser-kretslopp-och-miljogifter'];
const metod = naturkunskap1b['naturvetenskapligt-arbetssatt'];

export const naturkunskap1a1 = {
  'ekologi-och-hallbar-utveckling': ekologi,
  'kroppen-halsa-och-sjukdom': kroppen,
  'naturvetenskapligt-arbetssatt': metod,
};

export const naturkunskap1a2 = {
  'cellen-arv-och-evolution': cellen,
  'energi-och-klimat': energi,
  'resurser-kretslopp-och-miljogifter': resurser,
};

export const naturkunskap1b1 = {
  'ekologi-och-hallbar-utveckling': ekologi,
  'cellen-arv-och-evolution': cellen,
  'naturvetenskapligt-arbetssatt': metod,
};

export const naturkunskap1b2 = {
  'kroppen-halsa-och-sjukdom': kroppen,
  'energi-och-klimat': energi,
  'resurser-kretslopp-och-miljogifter': resurser,
};
