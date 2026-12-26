# FILAMENT.EXE

Landing page regalo in italiano per una Creality Ender-3 V2 Neo, con due filamenti PLA/PETG.

## Funzionalità
- Introduzione a terminale saltabile.
- Sblocco progressivo delle due bobine.
- Pannello informativo della stampante.
- Selettore del filamento **senza API**: quattro filtri con indicazioni motivate e casi in cui serve cautela.
- Diario di bordo responsive con tre tappe, progresso persistente e collegamento alla prossima sezione.
- Missioni facoltative e premio finale accessibile anche senza completarle.
- Salvataggio locale di sblocchi, missioni e materiale attivo.
- Nessuna libreria, server o dipendenza esterna.

## Come usarla
Apri `index.html` in un browser oppure carica `index.html` e `favicon.svg` nella radice di un repository GitHub e abilita GitHub Pages da **Settings → Pages → Deploy from a branch → main / (root)**.

L'eventuale URL pubblico sarà `https://NOMEUTENTE.github.io/NOMEREPOSITORY/` dopo l'attivazione, ma non è creato automaticamente da questi file.

## Personalizzazione
Nel file `index.html`, cerca `const MATERIALS` per modificare i colori, i valori di partenza e i testi delle bobine. Cerca `id="secret-copy"` per personalizzare il messaggio finale.

## Nota tecnica
I valori di temperatura sono soltanto indicativi. Verifica le specifiche delle bobine e dell'hotend. Il selettore non può garantire sicurezza o idoneità meccanica di un oggetto stampato.