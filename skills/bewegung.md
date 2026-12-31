# Animationen: was wir nutzen

Katalog für Apps und Website. Dauer, Kurven und Regeln stehen im Brand Book (`../design-system/README.md`, „Motion, hover, press“) und gehen vor: höchstens ein großer Effekt je Ansicht, nur `transform` und `opacity`, Eingaben warten nie auf eine Animation, `prefers-reduced-motion` wird beachtet.

## Nutzen

| Muster | Wo | Hinweis |
| --- | --- | --- |
| Skeleton beim Laden, Inhalt blendet ein | Apps | `.qvl-skeleton`, `.qvl-fade-enter` |
| Liste öffnet sich zum Detail | Apps | View Transitions |
| Sanftes Überblenden beim Seitenwechsel | Website | ohne Unterstützung im Browser normaler Wechsel |
| Unterstrich zeichnet sich unter Menülinks | Website | auch bei Tastaturfokus; aktive Seite ohne Hover erkennbar |
| Häkchen im Button nach dem Speichern | Apps | nur bei bestätigtem Erfolg, Button schrumpft nicht |
| Gleitende Tab-Markierung | Apps, Unterstrich-Tabs | Karteikarten-Reiter bleiben wie sie sind |
| Fortschritt in mehrstufigen Abläufen füllt sich | Apps | z. B. Team melden |
| Rückmeldung beim Tippen | Apps, Website-Formulare | immer mit Text, nie nur Farbe; Fehler erst nach dem Tippen |
| Leerzustand erscheint, wenn der letzte Eintrag geht | Apps | `EmptyState` mit `.qvl-enter` |
| Wechsel Hell und Nacht blendet über | Apps, Website | nur kurzes Überblenden |
| Pfeil wächst beim Hover, z. B. „Mehr erfahren“ | Website | auch bei Tastaturfokus; Link ist ohne Hover erkennbar |
| Kurzes Wackeln bei falscher Eingabe | Apps, Website-Formulare | einmal, unter 0,4 s, nur `transform`; Fehlermeldung bleibt stehen, bei reduzierter Bewegung kein Wackeln |

## Nicht nutzen

| Muster | Warum |
| --- | --- |
| Gummiband am Listenende | macht das Betriebssystem, das Brand Book schließt Gummiband aus |
| Wischaktionen | versteckt und ohne Tastatur nicht bedienbar |
| Gedrückt halten zum Bestätigen | schwer bedienbar; es bleibt beim `Dialog` |
| Schwebende Werkzeugleiste an der Textauswahl | kein Texteditor in unseren Produkten |
| Partikel-Effekt | für große Momente gibt es den Spektrum-Sweep |
| Gestapelte Mehrfachauswahl | kein Ziehen mehrerer Elemente in unseren Produkten |
| Überschrift schrumpft ins Menü | lange Titel in 11 Sprachen |
| Galeriebild wird bei Hover breiter | nur mit Maus |
| Farbvorhang beim Seitenwechsel | bremst |
