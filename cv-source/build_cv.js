// Builds the one-page CV as a Word file from cv_short.yml.
// Usage: node build_cv.js cv_short.yml output.docx
// The layout is deliberately plain (one column, no tables, text boxes, headers
// or images, real text for every heading) so that applicant tracking systems
// read it in the right order.
const fs = require('fs');
const yaml = require('js-yaml');
const {Document, Packer, Paragraph, TextRun, AlignmentType, TabStopType,
       LevelFormat, BorderStyle, ExternalHyperlink} = require('docx');

const cv = yaml.load(fs.readFileSync(process.argv[2], 'utf8'));
const FONT = 'Arial', SZ = 22;               // 11 pt body
const PAGE_W = 11907, PAGE_H = 16839;        // A4
const MARGIN_X = 1077, MARGIN_TOP = 1077, MARGIN_BOTTOM = 720;
const W = PAGE_W - 2 * MARGIN_X;

const run = (t, o = {}) => new TextRun({text: t, font: FONT, size: SZ, ...o});
// "**Bold:** rest" -> runs
const rich = (s, o = {}) => String(s).split(/(\*\*[^*]+\*\*)/).filter(Boolean)
  .map(p => p.startsWith('**') ? run(p.slice(2, -2), {...o, bold: true}) : run(p, o));
const section = t => new Paragraph({spacing: {before: 160, after: 80}, keepNext: true,
  border: {bottom: {style: BorderStyle.SINGLE, size: 6, color: '000000', space: 1}},
  children: [run(t.toUpperCase(), {bold: true, size: 24})]});
const tabs = [{type: TabStopType.RIGHT, position: W}];
const head = (l, d, first) => new Paragraph({spacing: {before: first ? 40 : 100, after: 0},
  keepNext: true, tabStops: tabs, children: [run(l, {bold: true}), ...(d ? [run('\t' + d, {bold: true})] : [])]});
const role = t => new Paragraph({spacing: {after: 20}, keepNext: true, children: rich(t, {italics: true})});
const bullet = t => new Paragraph({numbering: {reference: 'dash', level: 0}, spacing: {after: 10}, children: rich(t)});
const group = (t, first) => new Paragraph({spacing: {before: first ? 40 : 60, after: 20}, keepNext: true,
  children: [run(t, {bold: true})]});

const kids = [new Paragraph({alignment: AlignmentType.CENTER, spacing: {after: 120},
  children: [run(cv.name, {bold: true, size: 34})]})];
cv.contact.forEach((line, i) => {
  const ch = [];
  line.forEach((it, j) => {
    if (j) ch.push(run('  |  '));
    ch.push(it.link ? new ExternalHyperlink({link: it.link, children: [run(it.text)]}) : run(it.text));
  });
  kids.push(new Paragraph({alignment: AlignmentType.CENTER,
    spacing: {after: i === cv.contact.length - 1 ? 240 : 0}, children: ch}));
});
for (const s of cv.sections) {
  kids.push(section(s.title));
  (s.entries || []).forEach((e, i) => {
    kids.push(head(e.org, e.dates, i === 0));
    if (e.role) kids.push(role(e.role));
    (e.bullets || []).forEach(b => kids.push(bullet(b)));
  });
  (s.groups || []).forEach((g, i) => {
    kids.push(group(g.title, i === 0));
    g.bullets.forEach(b => kids.push(bullet(b)));
  });
  (s.bullets || []).forEach(b => kids.push(bullet(b)));
}

const doc = new Document({
  title: cv.name + ' - CV', creator: cv.name, description: 'Curriculum vitae of ' + cv.name,
  styles: {default: {document: {run: {font: FONT, size: SZ}}}},
  numbering: {config: [{reference: 'dash', levels: [{level: 0, format: LevelFormat.BULLET, text: '–',
    alignment: AlignmentType.LEFT, style: {paragraph: {indent: {left: 360, hanging: 240}}}}]}]},
  sections: [{properties: {page: {size: {width: PAGE_W, height: PAGE_H},
    margin: {top: MARGIN_TOP, bottom: MARGIN_BOTTOM, left: MARGIN_X, right: MARGIN_X}}}, children: kids}],
});
Packer.toBuffer(doc).then(b => fs.writeFileSync(process.argv[3], b));
