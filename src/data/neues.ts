// Änderungsprotokoll der Seite „Neues“. Neueste Einträge oben. Nur Inhaltliches, keine Kleinigkeiten am Aussehen.
// art: 'neu' (kommt dazu) oder 'geaendert' (gilt jetzt anders). ziel = Seite, optional mit Sprungmarke.
export interface Eintrag { art: 'neu' | 'geaendert'; titel: string; text: string; ziel?: string }
export interface Tag { datum: string; eintraege: Eintrag[] }

export const neues: Tag[] = [
  { datum: '2026-12-29', eintraege: [
    { art: 'neu', titel: 'Was sage ich, wenn …?', text: '50 Situationen aus dem Schulalltag zum Nachschlagen, mit Suche und Sätzen für den Moment.', ziel: 'situationen/' },
    { art: 'neu', titel: 'Warum so?', text: 'Am Ende jeder Anker-Seite stehen jetzt die Ideen, auf denen sie aufbaut.', ziel: 'haltung/' },
    { art: 'neu', titel: 'Und in deiner Klasse?', text: 'Was andere anpassen dürfen und was nicht verhandelbar ist.' , ziel: '' },
    { art: 'geaendert', titel: 'Grobe Beleidigung', text: 'Sofort Stufe drei, ruhig und ohne Wortgefecht. Vorher stand hier nur, dass die Warnung entfallen darf.', ziel: 'situationen/' },
  ] },
  { datum: '2026-12-26', eintraege: [
    { art: 'geaendert', titel: 'Drei Stufen', text: 'Warnung, dann Timeout, dann Timeout mit Wiedergutmachung und Nachricht nach Hause. Die Strichliste entfällt.', ziel: 'regeln/' },
    { art: 'geaendert', titel: 'Start in zwei Wochen', text: 'Alle zehn Routinen sind nach zwei Wochen eingeführt, jede in dem Moment, in dem wir sie zum ersten Mal brauchen.', ziel: 'training/' },
    { art: 'geaendert', titel: 'Hilfe folgt dem Versuch', text: 'Nicht zu arbeiten ist kein Regelbruch. Zuerst prüfe ich meinen Auftrag, dann traue ich dem Kind den Anfang zu.', ziel: 'standards/' },
    { art: 'neu', titel: 'Verantwortung übergeben', text: 'Der Schritt „Ihr übernehmt“ wird geplant, statt auf ein sicheres Zeichen zu warten.', ziel: 'haltung/' },
  ] },
  { datum: '2026-11-15', eintraege: [
    { art: 'neu', titel: 'Das System geht online', text: 'Neun Anker, das Ziel Flow, eine Stunde im System, alles auf einer Seite und Material zum Herunterladen.', ziel: '' },
  ] },
];
