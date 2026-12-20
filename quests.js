const RAW = `League of Legends|Gewinne 80 Ranked-Spiele;Gewinne 40 ARAMs;Erziele insgesamt 1000 Kills;Erziele insgesamt 1000 Assists;Sichere insgesamt 100 Drachen;Sichere insgesamt 30 Barons;Erreiche 20-mal eine positive KDA;Spiele 40 verschiedene Champions;Gewinne mit 10 verschiedenen Champions;Erziele insgesamt 10 Triple Kills;Erreiche 10-mal eine Bewertung von mindestens S;Gewinne 3 Spiele hintereinander#1;Gewinne 5 Spiele als Support;Gewinne 5 Spiele als ADC;Gewinne 20 Spiele als Jungler;Gewinne 10 Spiele auf einer Solo-Lane
Dead by Daylight|Entkomme 30-mal als Überlebender;Entkomme 50-mal als Überlebender;Repariere insgesamt 30 Generatoren vollständig;Repariere insgesamt 50 Generatoren vollständig;Befreie 50 Überlebende vom Haken;Heile 25 Überlebende vollständig;Öffne 10 Ausgangstore;Überlebe 5 Prüfungen, ohne gehakt zu werden;Hake insgesamt 50 Überlebende als Killer;Spiele 10 verschiedene Killer;Entkomme mit 3 Überlebenden und nur ihren eigenen Perks;Spiele 10 verschiedene Überlebende;Entkomme 5-mal mit einem anderen Überlebenden;Sammle insgesamt 5.000.000 Blutpunkte in Prüfungen;Sammle insgesamt 15.000.000 Blutpunkte in Prüfungen;Sammle insgesamt 25.000.000 Blutpunkte in Prüfungen
Fortnite|Erreiche 5 Top-5-Platzierungen;Erreiche 20 Top-10-Platzierungen;Eliminiere insgesamt 50 Gegner;Eliminiere insgesamt 100 Gegner als Team
Valorant|Gewinne 5 Matches;Gewinne 10 Matches;Erziele insgesamt 100 Kills;Erziele insgesamt 200 Kills
Counter-Strike 2|Gewinne 5 Matches;Erziele insgesamt 100 Kills
Rainbow Six Siege|Erziele insgesamt 50 Kills;Gewinne 3 Matches
Rocket League|Gewinne 5 Matches;Gewinne 10 Matches;Erziele insgesamt 25 Tore;Erziele insgesamt 50 Tore;Erziele 20 Assists;Erziele 3 Tore in einem Spiel#1;Erziele 3 Assists in einem Spiel#1
EA Sports FC 27/28|Gewinne 5 Spiele;Gewinne 10 Spiele;Erziele insgesamt 50 Tore (in Clubs);Erziele insgesamt 20 Assists (in Clubs)
PUBG|Erreiche 5 Top-10-Platzierungen;Erziele insgesamt 50 Kills;Erreiche 5 Top-5-Platzierungen
Fall Guys|Erreiche 5-mal das Finale;Erreiche 10-mal das Finale
Euro Truck Simulator 2|Schließe 10 Lieferungen ab;Schließe 25 Lieferungen ab;Fahre insgesamt 10.000 Kilometer;Kaufe eine eigene Garage und erweitere sie aufs Maximum
F1 Karriere|Beende die WM in den Top 3#1;Erreiche 10 Podiumsplätze;Gewinne 5 Rennen;Fahre 5 schnellste Rennrunden
Trackmania|Erreiche 20 Goldmedaillen;Erreiche 30 Goldmedaillen;Schließe 50 Strecken ab
GeoGuessr|Gewinne 5 Runden;Gewinne 10 Runden;Gewinne 20 Runden
Raft|Baue ein Floß mit mindestens 20 Fundamenten;Stelle einen Motor her;Schließe die Story ab
Dying Light|Sammle 20 Vorräte oder besondere Gegenstände;Schließe eine Nachtmission ab
LEGO-Spiel nach Wahl|Sammle 50 Minikits;Erreiche in 5 Leveln „Wahrer Jedi“ bzw. das Sammelziel;Erreiche 100 %#1
Mario Kart|Gewinne 30 Rennen bei Grand Prix;Gewinne 5 Grand Prix;Gewinne 3 Grand Prix hintereinander#1;Spiele 50 Rennen
Pummel Party|Gewinne 30 Minispiele
Golf with Your Friends|Schaffe 5 Hole-in-Ones;Schaffe 10-mal unter Par
Hearthstone|Gewinne 5 Spiele;Gewinne 10 Spiele;Schaffe 4000 Punkte auf dem Schlachtfeld
World of Warcraft|Erreiche Stufe 30
Elder Scrolls Online|Erreiche Level 50 mit einem neuen Charakter
Pokémon Revolution Online|Fange 50 Pokémon;Entwickle 10 Pokémon weiter;Besiege 8 Arenaleiter
REPO|Komme 10-mal bis Level 5;Komme 5-mal bis Level 6;Komme 1-mal bis Level 8`;
const NUM = /\d+(\.\d{3})*/;
const QUESTS = RAW.split("\n").flatMap(line => {
  const [game, list] = line.split("|");
  return list.split(";").map(s => {
    const [text, fix] = s.split("#");
    const m = text.match(NUM);
    return { game, text, id: game + "|" + text, goal: +fix || (m ? +m[0].replace(/\./g, "") : 1) };
  });
});
const NEED = Math.ceil(QUESTS.length * .95), MIN = Math.ceil(QUESTS.length * .9);
const done = (s, q) => (s.p[q.id] || 0) >= q.goal;
const count = s => QUESTS.filter(q => done(s, q)).length;
const days = s => s.start ? Math.max(0, 365 - Math.floor((Date.now() - new Date(s.start)) / 864e5)) : 365;
const el = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text ?? "", className: cls || "" });
async function load() {
  const r = await fetch("state.json?" + Date.now());
  if (!r.ok) throw Error();
  return r.json();
}
