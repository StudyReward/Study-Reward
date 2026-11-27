// Historia – nivåvarianter (Gy25).
//
// Historia 1a1 är den kortare kursen för yrkesprogrammen och bygger på fyra av
// kapitlen i 1b1. Historia 2a använder samma kapitel som 2b.

import { historia1b1 } from './historia-1b1.mjs';

export const historia1a1 = {
  'kallkritik-och-historiebruk': historia1b1['kallkritik-och-historiebruk'],
  'revolutioner-och-forandringsprocesser': historia1b1['revolutioner-och-forandringsprocesser'],
  'demokratisering-och-medborgarskap': historia1b1['demokratisering-och-medborgarskap'],
  'migration-och-kulturmoten': historia1b1['migration-och-kulturmoten'],
};

export const historia1a1Chapters = Object.entries(historia1a1).map(([slug, chapter]) => ({
  slug,
  ...chapter,
}));
