<p align="center">
  <a href="https://ag.tavardt.com/it/">
    <img src="https://ag.tavardt.com/assets/img/tavardt-banner.png" alt="TAVARDT" width="1024" />
  </a>
</p>

# Framework Consent Mode v2 & GDPR & Garante Privacy (`@tavardt-it/consent-mode-v2-framework`)

[![CI](https://github.com/TAVARDT-Italia/consent-mode-v2-garante-framework/actions/workflows/ci.yml/badge.svg)](https://github.com/TAVARDT-Italia/consent-mode-v2-garante-framework/actions/workflows/ci.yml)
[![TAVARDT Validatore Web](https://img.shields.io/badge/TAVARDT-Validatore%20Web-1e00ff.svg)](https://tools.tavardt.com/it/validatore-consent-mode-v2-gdpr/)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

GDPR (Reg. UE 2016/679), D.Lgs. 196/2003 (Art. 122) e Linee guida cookie e altri strumenti di tracciamento del Garante Privacy (10 giugno 2021): runtime JavaScript senza dipendenze + **Auditor CLI via \`npx\`** + **GitHub Action**.

## Requisiti Normativi Locali

" + "
".join(f"* {it}" for it in r['checklist_items']) + "

***

## 1. Analizza il tuo sito in 5 secondi (CLI)

Senza clonare il repository né installare dipendenze:

```bash
npx @tavardt-it/consent-mode-v2-framework https://ag.tavardt.com/it/
```

### Esempio reale di output da terminale

```text
==============================================================
  TAVARDT: Auditor Consent Mode v2 & GDPR & Garante Privacy
==============================================================
  Obiettivo:  https://ag.tavardt.com/it/
  Punteggio:   [####################] 100/100 (Voto A+)
  Stato:  CONFORME (>= 80)
--------------------------------------------------------------
  [OK]    Dichiarazione consent default presente (+25 pts)
  [OK]    Ordine di esecuzione prima di GTM / gtag.js (+20 pts)
  [OK]    4 segnali obbligatori v2 su "denied" (+25 pts)
  [OK]    ads_data_redaction & url_passthrough attivi (+10 pts)
  [OK]    Nessun pixel di terze parti attivo prima del consenso (+15 pts)
  [OK]    Riferimento Privacy / GDPR & Garante Privacy rilevato (+5 pts)
--------------------------------------------------------------
  Validatore web: https://tools.tavardt.com/it/validatore-consent-mode-v2-gdpr/
==============================================================
```

### Opzioni CLI (pronto per CI/CD e report)

* `--markdown`: genera una tabella pronta per Pull Request, Notion o report clienti.
* `--json`: output strutturato per automazioni e monitoraggio.
* `--strict`: restituisce codice `1` se il punteggio è inferiore a `80`.

***

## 2. Automazione GitHub Actions

Aggiungi a `.github/workflows/consent-audit.yml`:

```yaml
name: Consent Mode v2 Audit
on: [push, pull_request]

jobs:
  consent-audit:
    runs-on: ubuntu-latest
    steps:
      - uses: TAVARDT-Italia/consent-mode-v2-garante-framework@v1
        with:
          target: https://ag.tavardt.com/it/
          strict: 'true'
          format: 'markdown'
```

***

## 3. Integrazione Runtime in `<head>`

Inserisci `consent-mode-v2.js` rigorosamente **prima** di Google Tag Manager o `gtag.js`:

```html
<script src="consent-mode-v2.js"></script>
```

### Blocco dichiarativo per pixel di terze parti (`Meta`, `TikTok`, `Hotjar`, ecc.)

I pixel senza supporto nativo Consent Mode devono usare `type="text/plain"` e `data-tavardt-consent`:

```html
<script type="text/plain" data-tavardt-consent="marketing">
  fbq('init', 'IL_TUO_PIXEL_ID');
  fbq('track', 'PageView');
</script>
```

### API browser / npm (persistenza automatica e TypeScript)

```javascript
window.tavardtUpdateConsent({
  marketing: true,
  analytics: true,
  preferences: false
});

const current = window.tavardtGetConsent();
window.tavardtResetConsent();
```

Oppure via npm / bundler (include `index.d.ts`):

```bash
npm install @tavardt-it/consent-mode-v2-framework
```

```ts
import TAVARDTConsent from '@tavardt-it/consent-mode-v2-framework';

TAVARDTConsent.updateConsent({ marketing: true, analytics: true, preferences: false });
```

***

## 4. Test Automatizzati

```bash
npm test
```

***

## 5. Domande Frequenti (FAQ Legale e Tecnica in Italia)

### 1. Cosa prevedono il D.Lgs. 196/2003 (Art. 122) e le Linee guida del Garante Privacy del 10 giugno 2021?

Impongono il blocco preventivo di tutti i cookie e strumenti di tracciamento non tecnici prima del consenso espresso dell’utente. Dichiarare `denied` prima di GTM impedisce qualsiasi attivazione anticipata.

### 2. Perché il runtime conserva la scelta per 180 giorni (6 mesi)?

Le Linee guida del Garante Privacy prevedono che la scelta dell’utente venga registrata per non riproporre il banner prima che siano trascorsi almeno 6 mesi (`DEFAULT_TTL_DAYS = 180`), salvo modifiche sostanziali.

### 3. Lo scrolling della pagina può essere considerato valido come consenso?

No. Il Garante Privacy vieta lo scrolling implicito e i cookie wall senza alternativa equa. Il banner deve offrire un comando di chiusura/rifiuto (es. X) equivalente all’accettazione prima di invocare `window.tavardtUpdateConsent(...)`.

### 4. Come vengono bloccati i pixel di terze parti come Meta, TikTok o Clarity?

Inserendo `type="text/plain" data-tavardt-consent="marketing"` sul tag `<script>`. L’auditor CLI segnala automaticamente qualsiasi pixel esposto nell’HTML iniziale senza blocco preventivo.

### 5. Come verificare la conformità tecnica di un sito italiano prima del rilascio?

Esegui `npx @tavardt-it/consent-mode-v2-framework https://tuo-sito.it --strict` oppure integra la GitHub Action nella pipeline CI/CD.

***

## Link Utili

* **Validatore Web Gratuito (Browser):** https://tools.tavardt.com/it/validatore-consent-mode-v2-gdpr/
* **Portale Aziendale:** https://ag.tavardt.com/it/
* **Checklist Tecnica:** [checklist.md](checklist.md)
* **Contatto Tecnico:** https://ag.tavardt.com/it/contatto/

***

## Licenza

Distribuito con Licenza MIT. Vedi [LICENSE](LICENSE).

© 2027 TAVARDT. Tutti i diritti riservati.
