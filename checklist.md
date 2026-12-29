# Checklist Tecnica GDPR, D.Lgs. 196/2003 e Garante Privacy (Italia)

**Quadro Normativo:** GDPR (Reg. UE 2016/679), D.Lgs. 196/2003 (Art. 122) e Linee guida cookie e altri strumenti di tracciamento del Garante Privacy (10 giugno 2021)  
**Gestito da:** [TAVARDT Italia](https://ag.tavardt.com/it/)

---

## Controlli Tecnici e Legali Obbligatori

* **Blocco preventivo (Linee guida Garante 10/06/2021):** Impostare `ad_storage`, `ad_user_data`, `ad_personalization` e `analytics_storage` su `denied` prima di GTM.
* **Equivalenza di rifiuto e chiusura (X):** Il banner di primo livello deve consentire di continuare senza accettare (nessuno scrolling implicito).
* **Conservazione della scelta (almeno 6 mesi / 180 giorni):** Non riproporre il banner prima della scadenza salvo mutamento significativo delle condizioni.
* **Blocco pixel di terze parti e revoca:** Usare `type="text/plain" data-tavardt-consent="..."` e consentire la revoca tramite `tavardtResetConsent()`.

---

## Strumenti di Diagnostica Online

Verifica la governance dei tag con la suite diagnostica TAVARDT:

* [Consent Mode v2 & GDPR & Garante Privacy Validator](https://tools.tavardt.com/it/validatore-consent-mode-v2-gdpr/)
* [TAVARDT Italia Diagnostic Portal](https://tools.tavardt.com/it/)

---

## Consulenza Specializzata

Per audit GDPR/Garante Privacy e governance dei tag in Italia, contatta **[TAVARDT Italia](https://ag.tavardt.com/it/contatto/)**.
