// Fabrique le CV Word, lisible par les ATS : npm run cv
// Résultat dans cv/ ; l'enregistrer ensuite en PDF depuis Word, dans public/cv/.
// Deux versions : avec photo, et « -sans-photo » pour les sites d'emploi qui la refusent.
// Dans les deux, tout est du vrai texte sur une seule colonne : la photo flotte à part.
// Coordonnées facultatives, jamais écrites dans le dépôt : variables CV_EMAIL et CV_TEL.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { AlignmentType, BorderStyle, Document, ExternalHyperlink, HeadingLevel, HorizontalPositionAlign, HorizontalPositionRelativeFrom, ImageRun, LevelFormat, Packer, Paragraph, TabStopType, TextRun, TextWrappingType, VerticalPositionRelativeFrom } from 'docx';
import textes from './cv-textes.mjs';

const POLICE = 'Calibri';
const BLEU = '1D4F9E';
const NUIT = '14233F';
const LARGEUR = 11906 - 2 * 1080;
const photo = readFileSync(new URL('./photo-cv.png', import.meta.url));
const image = (alt) => new ImageRun({
  type: 'png', data: photo, transformation: { width: 108, height: 108 }, altText: { name: 'Photo', title: 'Photo', description: alt },
  floating: {
    horizontalPosition: { relative: HorizontalPositionRelativeFrom.MARGIN, align: HorizontalPositionAlign.RIGHT },
    verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 560000 },
    wrap: { type: TextWrappingType.SQUARE },
  },
});
const { CV_EMAIL, CV_TEL } = process.env;
const run = (text, o = {}) => new TextRun({ text, ...o });
const lien = (texte, url) => new ExternalHyperlink({ link: url, children: [run(texte, { color: BLEU })] });
const para = (children, o = {}) => new Paragraph({ children, spacing: { after: 40 }, ...o });

function bloc(b) {
  if (b.poste) {
    return [
      para([run(b.poste, { bold: true }), run(`\t${b.dates}`, { bold: false, color: '444444' })], { heading: HeadingLevel.HEADING_2, tabStops: [{ type: TabStopType.RIGHT, position: LARGEUR }] }),
      para([run(b.lieu, { bold: true, color: BLEU })], { keepNext: true, spacing: { after: 10 } }),
      ...b.points.map((p) => para([run(p)], { numbering: { reference: 'puces', level: 0 }, spacing: { after: 10 } })),
    ];
  }
  return [para([...(b.nom ? [run(`${b.nom} : `, { bold: true, color: NUIT })] : []), run(b.texte)], { spacing: { after: 20 } })];
}

mkdirSync('cv', { recursive: true });
for (const t of Object.values(textes)) {
  for (const avecPhoto of [true, false]) {
  const coordonnees = [CV_TEL, CV_EMAIL].filter(Boolean).join(' | ');
  const doc = new Document({
    title: `${t.sujet} Amine CHIBOUB, ${t.titre}`, creator: 'Amine CHIBOUB', subject: t.sujet,
    styles: {
      default: {
        document: { run: { font: POLICE, size: 22, language: { value: t.lang } } },
        title: { run: { font: POLICE, size: 52, bold: true, color: NUIT }, paragraph: { spacing: { before: 0, after: 0 }, keepNext: true } },
        heading1: { run: { font: POLICE, size: 25, bold: true, color: BLEU }, paragraph: { spacing: { before: 120, after: 50 }, keepNext: true } },
        heading2: { run: { font: POLICE, size: 22, bold: true, color: NUIT }, paragraph: { spacing: { before: 60, after: 0 }, keepNext: true } },
      },
    },
    numbering: { config: [{ reference: 'puces', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 200 } } } }] }] },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 960, bottom: 960, left: 1080, right: 1080 } } },
      children: [
        new Paragraph({ heading: HeadingLevel.TITLE, children: [...(avecPhoto ? [image('Amine CHIBOUB')] : []), run('Amine CHIBOUB')] }),
        para([run(t.titre, { bold: true, size: 26, color: BLEU })]),
        para([run(t.ville)], { spacing: { after: 0 } }),
        ...(coordonnees ? [para([run(coordonnees)], { spacing: { after: 0 } })] : []),
        para([lien('linkedin.com/in/mohamed-amine-chiboub', 'https://www.linkedin.com/in/mohamed-amine-chiboub/'), run(' | '), lien('chiboubamine.netlify.app', 'https://chiboubamine.netlify.app')]),
        ...t.sections.flatMap(([titre, blocs]) => [
          new Paragraph({ heading: HeadingLevel.HEADING_1, children: [run(titre)], border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: BLEU, space: 1 } } }),
          ...blocs.flatMap(bloc),
        ]),
      ],
    }],
  });
  writeFileSync(`cv/${t.fichier}${avecPhoto ? '' : '-sans-photo'}.docx`, await Packer.toBuffer(doc));
  }
}
