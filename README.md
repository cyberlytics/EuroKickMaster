# Euro Kick Master

### Intro: 

Der Euro Kick Master ist ein Tippspiel, das sich auf die EM 2024 konzentriert. Dabei können die Teilnehmer alle relevanten Ergebnisse sehen und auf einzelne Spiele tippen. Das Punktesystem für die Vorhersagen der Spielergebnisse ist wie folgt gestaltet:
Für einen korrekten Tipp des exakten Endergebnisses werden 3 Punkte vergeben. Wenn das genaue Torverhältnis korrekt vorhergesagt wird, aber nicht das exakte Ergebnis, gibt es 2 Punkte. Für die korrekte Vorhersage des Siegers, ohne das genaue Ergebnis oder Torverhältnis, erhält man 1 Punkt. Bei einer falschen Vorhersage der siegreichen Mannschaft gibt es keine Punkte.

### Installation

Dazu navigiert man im Projektverzeichnis zum Ordner *sys-src* und führt im Terminal den Befehl *npm install* aus, um die notwendigen Abhängigkeiten zu installieren. Anschließend wird das Projekt mit dem Befehl *npm run dev* im Entwicklermodus gestartet. Mit *npm run build* und *npm run start* wird der Produktionscode erstellt. 

Um das Projekt mit Docker zu starten muss man folgende Befehle ausführen:
- docker-compose up  und flag --build für neues Builden

### Umgebungsvariablen 

Außerdem sind mehere Umgebungsvariablen nötig. Dazu können sie eine *.env* Datei in *sys-src* anlegen und den unteren Code einfügen.
- für Clerk
- für Datenbank Vercel 

```
POSTGRES_DATABASE="--"
POSTGRES_HOST="--"
POSTGRES_PASSWORD="--"
POSTGRES_PRISMA_URL="--"
POSTGRES_URL="--"
POSTGRES_URL_NON_POOLING="--"
POSTGRES_URL_NO_SSL="--"
POSTGRES_USER="--"
NEXT_PUBLIC_CLERK_FRONTEND_API="-"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="--"
CLERK_SECRET_KEY="--"
```

