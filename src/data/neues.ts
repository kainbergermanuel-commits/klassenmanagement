// Änderungsprotokoll der Seite „Neues“. Neueste Einträge oben. Nur Inhaltliches, keine Kleinigkeiten am Aussehen.
// art: 'neu' (kommt dazu) oder 'geaendert' (gilt jetzt anders). ziel = Seite, optional mit Sprungmarke.
export interface Eintrag { art: 'neu' | 'geaendert'; titel: string; text: string; ziel?: string }
export interface Tag { datum: string; eintraege: Eintrag[] }

export const neues: Tag[] = [
  { datum: '2026-12-31', eintraege: [
    { art: 'neu', titel: 'Eine Frage vor dem Ärger', text: 'Wie war ich mit zwölf? Die Antwort ändert nicht die Regel, aber meinen Ton.', ziel: 'haltung/#mit-zwoelf' },
    { art: 'neu', titel: 'Meine Prüfliste bei Unruhe', text: 'Acht Fragen an mich, bevor ich die Ursache bei der Klasse suche.', ziel: 'selbstfuehrung/#pruefliste' },
    { art: 'geaendert', titel: 'Den Anfang sichern', text: 'Vor der Stillarbeit zeigt jedes Kind kurz, dass es den ersten Schritt kennt.', ziel: 'standards/#hilfe' },
    { art: 'neu', titel: 'Drei Vorschläge, noch nicht entschieden', text: 'Zwei Minuten Vorschau und Gruppenarbeit bei den Routinen, Höflichkeit in drei Paaren bei den Gewohnheiten.', ziel: 'routinen/#vorschau' },
    { art: 'neu', titel: 'Woher die Ideen kommen', text: 'Startseite und Quellen führen jetzt zur Ausrichtung, der Sammlung hinter dem System.', ziel: 'quellen/' },
  ] },
  { datum: '2026-12-29', eintraege: [
    { art: 'neu', titel: 'Mitfühlen, ohne es mitzunehmen', text: 'Drei Schritte, wenn mir der Kummer eines Kindes nahegeht.', ziel: 'selbstfuehrung/#mitfuehlen' },
    { art: 'neu', titel: 'Drei Sätze für das schwierige Elterngespräch', text: 'Worum es geht, was am Ende stehen soll, und ob das so passt.', ziel: 'situationen/#eltern-gespraech' },
    { art: 'neu', titel: 'Statt „nie“ und „immer“', text: 'Sagen, was ich gesehen habe und was es bewirkt.', ziel: 'situationen/#nie-immer' },
    { art: 'neu', titel: 'Wenn ein Kind mir etwas anvertraut', text: 'Zuerst zählt, dass es gekommen ist. Erst dann kommt die Sache.', ziel: 'situationen/#kind-vertraut' },
    { art: 'neu', titel: 'Wenn ich nicht da bin', text: 'Die Klasse trägt die Vertretungsstunde. Ein Plakat mit vier Schritten erinnert sie an den Ablauf.', ziel: 'routinen/#vertretung' },
    { art: 'neu', titel: 'Die Kinder erklären es mir', text: 'Wo sie beim Erklären stocken, ist der Ablauf noch unklar.', ziel: 'training/#kinder-erklaeren' },
    { art: 'neu', titel: 'Regel 3 sichtbar machen', text: 'Was sehe und höre ich, wenn jemand respektvoll ist?', ziel: 'regeln/#regel-3' },
    { art: 'neu', titel: 'Situationen mit Eltern', text: 'Eine verärgerte Nachricht und der Wunsch nach einer Ausnahme: freundlich zuhören, beim Plan bleiben.', ziel: 'situationen/#eltern' },
    { art: 'neu', titel: 'Ein neues Kind kommt', text: 'Vorbereiten, persönlich begrüßen und zwei Monate lang eine Patenschaft.', ziel: 'situationen/#neues-kind' },
    { art: 'neu', titel: 'Wer hat heute nichts von mir gehört?', text: 'Eine Frage nach der Stunde für die Kinder, die nie auffallen.', ziel: 'beziehung/#nichts-gehoert' },
    { art: 'neu', titel: 'Wozu Ruhe?', text: 'Zuhören, Training, Wachstum und im besten Fall Flow: was Ruhe möglich macht.', ziel: 'flow/' },
    { art: 'neu', titel: 'Was sage ich, wenn …?', text: 'Situationen aus dem Schulalltag zum Nachschlagen, mit Suche und Sätzen für den Moment.', ziel: 'situationen/' },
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
