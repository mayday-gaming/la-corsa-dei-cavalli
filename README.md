# La corsa dei cavalli

Il classico gioco con le carte italiane, da giocare nel browser contro avversari guidati dal computer.

**Gioca:** https://mayday-gaming.github.io/la-corsa-dei-cavalli/

![Cavallo di Coppe](art/c9.webp) ![Cavallo di Denari](art/d9.webp)

## Come si gioca

1. **Quota.** A ogni corsa tutti mettono 20 gettoni nel montepremi.
2. **Puntate.** Si punta su uno o più cavalli. Meno un cavallo è puntato, più paga.
3. **Si gira.** Ogni carta fa avanzare di un passo il cavallo di quel seme. Vince chi fa sette passi.
4. **Carte di pista.** Quando tutti e quattro raggiungono una delle sei carte coperte, si scopre: quel seme torna indietro di uno.
5. **Rilancio.** Quando un cavallo arriva al quarto passo si riaprono le puntate, una volta sola.
6. **Si paga.** Chi ha puntato sul vincitore si divide il montepremi in proporzione. Se nessuno l'ha scelto, passa alla corsa dopo.

Dopo cinque corse vince chi ha più gettoni.

## Sviluppo

HTML, CSS e JavaScript senza dipendenze né build:

```sh
python3 -m http.server 8000
```

| File | Contenuto |
| --- | --- |
| `rules.js` | regole e IA, senza accesso alla pagina |
| `horses.js` | cavalli animati su canvas |
| `fx.js` | particelle, suoni e musica generati |
| `app.js` | interfaccia e fasi della partita |
| `tools/art.py`, `tools/paint.py` | generano carte, cavalli e pista in `art/` |
| `tools/playtest.py` | gioca una giornata intera in Chromium |

Gli script in `tools/` richiedono `playwright`, `opencv-python-headless` e `numpy`. Lo sfondo, il dorso delle carte e i ritratti non sono generati qui: vengono dal gioco Mercante in fiera.
