#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { auditHtml, auditUrl, formatMarkdown } = require('../lib/auditor');

function printHelp() {
  console.log(`
TAVARDT Italia — Auditor Consent Mode v2 & GDPR & Garante Privacy

Utilizzo:
  npx @tavardt-it/consent-mode-v2-framework <url-or-html-file> [options]

Opzioni:
  --json       Output strutturato in JSON
  --markdown   Output Markdown pronto per Pull Request / report
  --strict     Restituisce codice 1 se il punteggio è inferiore a 80
  -h, --help   Mostra questo aiuto

Esempi:
  npx @tavardt-it/consent-mode-v2-framework https://ag.tavardt.com/it/
  npx @tavardt-it/consent-mode-v2-framework ./index.html --markdown
`);
}

function printScorecard(report) {
  const barFilled = Math.round(report.score / 5);
  const bar = '#'.repeat(barFilled) + '-'.repeat(20 - barFilled);
  console.log('');
  console.log('==============================================================');
  console.log('  TAVARDT Italia — Auditor Consent Mode v2 & GDPR & Garante Privacy');
  console.log('==============================================================');
  console.log(`  Obiettivo:  ${report.url}`);
  console.log(`  Punteggio:   [${bar}] ${report.score}/100 (Voto ${report.grade})`);
  console.log(`  Stato:  ${report.compliant ? "CONFORME (>= 80)" : "ATTENZIONE — RISCHIO GARANTE / ADS (< 80)"}`);
  console.log('--------------------------------------------------------------');
  for (const c of report.checks) {
    const badge = c.passed ? '[OK]   ' : '[FAIL] ';
    console.log(`  ${badge} ${c.label} (+${c.points} pts)`);
    console.log(`           ${c.detail}`);
  }
  console.log('--------------------------------------------------------------');
  console.log('  Validatore web: https://tools.tavardt.com/it/validatore-consent-mode-v2-gdpr/');
  console.log('==============================================================');
  console.log('');
}

function looksLikeLocalPath(target) {
  return (
    target.startsWith('./') ||
    target.startsWith('../') ||
    target.startsWith('/') ||
    /^[a-zA-Z]:[\\/]/.test(target) ||
    /\.html?$/i.test(target)
  );
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes('-h') || args.includes('--help')) {
    printHelp();
    process.exit(0);
  }

  const target = args.find((a) => !a.startsWith('-'));
  if (!target) {
    console.error("Errore: indicare un URL o percorso di file HTML locale.");
    process.exit(1);
  }

  const useJson = args.includes('--json');
  const useMarkdown = args.includes('--markdown');
  const strict = args.includes('--strict');

  let report;
  const localPath = path.resolve(process.cwd(), target);
  if (fs.existsSync(localPath) && fs.statSync(localPath).isFile()) {
    const html = fs.readFileSync(localPath, 'utf8');
    report = auditHtml(html, localPath);
  } else if (!/^https?:\/\//i.test(target) && looksLikeLocalPath(target)) {
    throw new Error("File HTML locale non trovato: {path}".replace('{path}', localPath));
  } else {
    report = await auditUrl(target);
  }

  if (useJson) {
    console.log(JSON.stringify(report, null, 2));
  } else if (useMarkdown) {
    console.log(formatMarkdown(report));
  } else {
    printScorecard(report);
  }

  if (strict && !report.compliant) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`Errore durante l'audit: ${err.message}`);
  process.exit(1);
});
