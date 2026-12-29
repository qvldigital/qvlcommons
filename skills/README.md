# Design-Skills im Paket

Prüflisten für die Gestaltung von Apps und Website. Sie werden gelesen, nicht installiert: vor einem Design-Review oder einem neuen Bildschirm die passende Datei öffnen.

| Datei | Wofür |
| --- | --- |
| `ux-heuristics/SKILL.md` | Navigation, Formulare, Abläufe: Findet man sich zurecht? |
| `refactoring-ui/SKILL.md` | Hierarchie, Abstände, Lesbarkeit |
| `microinteractions/SKILL.md` | Buttons, Schalter, Lade- und Fehlerzustände |
| `bewegung.md` | QVL-Katalog der Animationen: was wir nutzen und was nicht |

## Vorrang

`../CLAUDE.md` und `../design-system/README.md` gehen immer vor. Aus den fremden Skills gilt insbesondere **nicht**:

- Farbwerte, Grautöne, Schatten-, Abstands- und Schrift-Skalen: Es gelten die Tokens aus `design-system/tokens.json`.
- Vibration, Ton, Konfetti und eigene „Signature Moments“: Es gilt das Bewegungsbudget aus dem Brand Book.
- Tap-Ziele unter 44 px (WCAG-Untergrenze 24 px): Bei uns sind 44 px das Minimum.
- Punktzahlen und Antwortformate, außer jemand fragt nach einem Audit.

Widerspricht ein Skill der CI an anderer Stelle, als Frage an die CI notieren.

## Herkunft und Lizenz

`ux-heuristics`, `refactoring-ui` und `microinteractions` stammen aus [wondelai/skills](https://github.com/wondelai/skills/tree/5702729f134fbaeb290d59ef438f561826affcb1) (Commit `5702729`, 25.12.2026), MIT-Lizenz, siehe `LICENSE-wondelai.txt`. Geändert: nur die Affiliate-Parameter aus den Buch-Links entfernt. Die in den Texten erwähnten `references/`-Dateien sind nicht übernommen; bei Bedarf im verlinkten Stand nachlesen.

Zum Aktualisieren den neuen Stand vor der Übernahme lesen und Commit und Datum hier nachziehen.
