# FILAMENT.EXE v3.4
Il regalo digitale e copilota per PLA/PETG sulla Creality Ender-3 V2 Neo.

## Uso
Apri `index.html` in un browser moderno. Non richiede installazione, API o servizi esterni. Per un server di sviluppo:
```sh
python3 -m http.server 8000
```
Apri http://localhost:8000.

## Cosa include
- Selezione immediata PLA/PETG, guide pratiche e profili personalizzabili.
- Salvataggio dei profili nel browser e copia testuale; nessun controllo fisico della stampante.
- Selettore per destinazione d'uso e avvisi per applicazioni critiche.
- Troubleshooting, libreria progetti con immagini illustrative locali e missione segreta facoltativa.
- Interfaccia responsive, con navigazione mobile, sezioni espandibili e nessuno sblocco obbligatorio.

## File
- `index.html` — struttura e contenuti.
- `styles.css` — design e responsive.
- `app.js` — logica e interazioni.
- `tests/logic.test.cjs` — test di validazione e raccomandazioni.

Esegui i test: `node --test tests/logic.test.cjs`. Nessun pacchetto da installare.

## Pubblicazione
Il repository è pubblico e GitHub Pages pubblica automaticamente il branch main. [Sito](https://giorgiamoioli.github.io/Regalo-di-Natale-amore-/). Non è necessario Lovable né alcun backend, database, account o integrazione. I collegamenti Creality sono semplici riferimenti facoltativi. La versione originale rimane nella cronologia Git e nello ZIP già presente.

## Nota tecnica
Riferimenti generici, non profili garantiti. Verifica prima etichetta, limiti raccomandati dell'hotend reale, compatibilità del piatto e ventilazione. Il modulo applica limiti di prudenza propri e non controlla fisicamente l'hardware. La marca delle due bobine non è nota. I dati dei profili sono salvati solo sul dispositivo, non sincronizzati.

Fonti: [Ender-3 V2 Neo](https://www.creality.com/products/ender-3-v2-neo-3d-printer), [guida PETG](https://www.creality.com/blog/what-is-petg-filament), [guida filamenti](https://store.creality.com/blogs/all/best-filament-for-ender-3-v2-pro-s1).
