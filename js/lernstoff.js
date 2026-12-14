// ==========================================================
// Lernbegleiter – Lernübersichten zum Durchlesen
// Jede Übersicht gehört zu einem Fach. Ein Lernset kann mit
// "lesestoff": "<name>" auf eine Übersicht verweisen.
// Blöcke: p (Absatz), h (Zwischenüberschrift), ul/ol (Listen),
// box (Kasten: rot = Falle, blau = Beispiel, grau = Tipp), tab (Tabelle).
// **fett** im Text wird fett angezeigt.
// ==========================================================

const LERNSTOFF = {
 "parfum": {
  "titel": "Das Parfum – Lernübersicht",
  "untertitel": "Grenouille, Schlüsselszenen, Erzähltechnik und wie du die Analyse schreibst",
  "fach": "Deutsch",
  "kapitel": [
   {
    "id": "plan",
    "titel": "Lernplan bis zur Klausur",
    "bloecke": [
     {
      "t": "p",
      "x": "Klausur: **Dienstag, 15.12.**, Szenenanalyse zu einem Auszug aus „Das Parfum“. Arbeite die Blöcke der Reihe nach ab und mach zwischen den Blöcken 5 Minuten Pause."
     },
     {
      "t": "tab",
      "kopf": [
       "Wann",
       "Dauer",
       "Aufgabe"
      ],
      "zeilen": [
       [
        "Heute 1",
        "25 Min.",
        "Kapitel 3–6 lesen: Schlüsselszenen, Grenouilles Charakter, Entwicklung, Beziehungen."
       ],
       [
        "Heute 2",
        "25 Min.",
        "Quiz **„Grenouille & Schlüsselszenen“** in der App, bis die erste Runde durch ist."
       ],
       [
        "Heute 3",
        "20 Min.",
        "Kapitel 8–10 lesen: Erzählsystem, Aufbau der Analyse, Stilmittel."
       ],
       [
        "Heute 4",
        "25 Min.",
        "Quiz **„Szenenanalyse schreiben“** in der App."
       ],
       [
        "Heute 5",
        "30 Min.",
        "Ohne Vorlage schreiben: Einleitung und Absatz „Erzählsystem“ zur Mirabellen-Szene. Danach mit Kapitel 11 vergleichen und Fehlendes rot ergänzen."
       ],
       [
        "Heute 6",
        "20 Min.",
        "Im alten Quiz **„Das Parfum – Klausurvorbereitung“** die 17 offenen Fragen beantworten."
       ],
       [
        "Heute 7",
        "15 Min.",
        "In allen drei Quizzes „Nur meine Fehler üben“. Danach Schluss, spätestens 22:30 ins Bett."
       ],
       [
        "Morgen früh",
        "10 Min.",
        "Nur Kapitel 12 (Checkliste) und die Formulierungsbausteine aus Kapitel 9 lesen. Nichts Neues mehr."
       ]
      ]
     },
     {
      "t": "box",
      "art": "grau",
      "titel": "Tipp",
      "x": [
       "Nicht alles auswendig lernen. Du brauchst für jede Szene: **Was passiert? Warum ist sie wichtig? Was zeigt sie über Grenouille? Wie erzählt der Erzähler?**"
      ]
     }
    ]
   },
   {
    "id": "ueberblick",
    "titel": "Der Roman auf einen Blick",
    "bloecke": [
     {
      "t": "tab",
      "kopf": [
       "",
       ""
      ],
      "zeilen": [
       [
        "Autor, Titel",
        "Patrick Süskind: „Das Parfum. Die Geschichte eines Mörders“"
       ],
       [
        "Erschienen",
        "1985 (Postmoderne)"
       ],
       [
        "Handlungszeit",
        "18. Jahrhundert, Zeit der Aufklärung: von Grenouilles Geburt 1738 bis zu seinem Tod 1767"
       ],
       [
        "Textsorte",
        "Roman. Er spielt mit mehreren Gattungen: Künstlerroman, Bildungsroman, Kriminalroman, Märchen"
       ],
       [
        "Aufbau",
        "Vier Teile, 51 Kapitel. Teil 1 Paris, Teil 2 Auvergne und Montpellier, Teil 3 Grasse, Teil 4 (ein Kapitel) wieder Paris"
       ],
       [
        "Thema",
        "Ein Genie ohne Eigengeruch und ohne Gefühl für andere will mit einem Duft die Liebe aller Menschen erzwingen und scheitert an sich selbst"
       ]
      ]
     },
     {
      "t": "h",
      "x": "Die Handlung in 6 Sätzen"
     },
     {
      "t": "p",
      "x": "Jean-Baptiste Grenouille wird 1738 am stinkendsten Ort von Paris geboren. Er hat selbst keinen Geruch, aber den besten Geruchssinn der Welt. Er wächst ohne Liebe auf, arbeitet beim Gerber Grimal und lernt beim Parfumeur Baldini, wie man Düfte herstellt. Nach sieben Jahren allein in einer Höhle merkt er, dass er keinen Eigengeruch hat, und stellt sich in Montpellier einen künstlichen Menschengeruch her. In Grasse tötet er 25 junge Frauen, um aus ihrem Duft das vollkommene Parfum zu machen. Damit verwandelt er seine Hinrichtung in eine Massenorgie, merkt aber, dass er die Menschen hasst und selbst nie geliebt wird, und lässt sich in Paris aus „Liebe“ auffressen."
     },
     {
      "t": "box",
      "art": "blau",
      "titel": "Kreisstruktur",
      "x": [
       "Der Roman beginnt und endet am **Friedhof der Unschuldigen** in Paris. Grenouilles Weg führt also trotz aller Macht zurück an den Anfang, in den Gestank. Das kannst du im Schluss jeder Analyse nutzen."
      ]
     }
    ]
   },
   {
    "id": "szenen",
    "titel": "Die Schlüsselszenen",
    "bloecke": [
     {
      "t": "p",
      "x": "Zu jeder Szene: **was passiert** und **warum sie für die Analyse wichtig ist**. Wenn morgen eine davon drankommt, hast du sofort den Kontext."
     },
     {
      "t": "tab",
      "kopf": [
       "Szene",
       "Was passiert",
       "Warum wichtig"
      ],
      "zeilen": [
       [
        "1. Geburt (Teil 1)",
        "Die Mutter bringt ihn unter dem Fischtisch zur Welt und will ihn sterben lassen. Sein Schrei verrät sie, sie wird hingerichtet.",
        "Start ohne Liebe. Schon sein erster Laut bringt einen Menschen um. Der Erzähler sagt: Er entscheidet sich gegen die Liebe, aber für das Leben."
       ],
       [
        "2. Amme und Pater Terrier",
        "Die Amme Jeanne Bussie bringt ihn zurück, weil er nicht riecht. Terrier hält das für Aberglauben, bis der Säugling an ihm schnüffelt.",
        "Das Motiv **fehlender Eigengeruch** wird eingeführt. Auch der „aufgeklärte“ Pater fühlt sich bloßgestellt und flieht vor dem Kind."
       ],
       [
        "3. Bei Madame Gaillard und Grimal",
        "Gaillard zieht ihn ohne Gefühl auf, Grimal nutzt ihn als Arbeitstier. Er überlebt Milzbrand.",
        "Grenouille überlebt wie eine **Zecke**: zäh, genügsam, abgekapselt. Er sammelt Gerüche statt Beziehungen."
       ],
       [
        "4. Das Mirabellenmädchen",
        "Am Abend eines Feuerwerks folgt er einem Duft zur Rue des Marais und erwürgt das Mädchen, um ihren Duft ganz zu besitzen.",
        "**Wendepunkt**: Er ist zum ersten Mal glücklich und findet sein Lebensziel, der größte Parfumeur aller Zeiten zu werden. Der Mord ist für ihn keine Schuld, sondern eine Offenbarung."
       ],
       [
        "5. Bei Baldini",
        "Er mischt „Amor und Psyche“ ohne Rezept und verbessert es. Baldini kauft ihn Grimal ab und wird reich.",
        "Genie gegen Regelhandwerk. Grenouille wechselt von der unterlegenen zur überlegenen Position."
       ],
       [
        "6. Die Höhle (Teil 2)",
        "Sieben Jahre allein auf dem Plomb du Cantal. In einem Traum merkt er, dass er selbst nicht riecht.",
        "Rückzug und Selbstvergötterung, dann **Identitätskrise**. Ab hier sucht er einen Duft für sich selbst."
       ],
       [
        "7. Montpellier und der Marquis",
        "Er mischt aus Katzenkot, Käse und Essig einen Menschengeruch. Plötzlich nehmen ihn alle wahr.",
        "Er entdeckt die **Macht der Düfte über Menschen** und seine Verachtung für sie. Daraus entsteht sein Plan."
       ],
       [
        "8. Laure über die Mauer (Teil 3)",
        "In Grasse riecht er Laure Richis über die Gartenmauer.",
        "Laure wird das Ziel seines Lebenswerks. Die anderen Mädchen sind nur Vorstufe."
       ],
       [
        "9. Die Morde und Richis' Flucht",
        "Er tötet 24 Mädchen. Richis erkennt das System und flieht mit Laure. Grenouille folgt ihrer Spur und tötet sie in La Napoule.",
        "Duell zweier Strategen. Grenouille zeigt sich als kühler, methodischer Täter."
       ],
       [
        "10. Der Richtplatz",
        "Er trägt das fertige Parfum. Die Menge hält ihn für einen Engel, die Hinrichtung wird zur Orgie, Richis will ihn adoptieren.",
        "**Höhepunkt und Umkehr**: totale Macht, aber leerer Triumph. Er merkt, dass er die Menschen hasst und dass sie nur den Duft lieben, nicht ihn."
       ],
       [
        "11. Das Ende (Teil 4)",
        "Am Friedhof der Unschuldigen gießt er das Parfum über sich und wird von Gesindel aufgefressen.",
        "Selbstvernichtung, Kreisstruktur, Parodie des Abendmahls."
       ]
      ]
     }
    ]
   },
   {
    "id": "charakter",
    "titel": "Grenouille: Charakter",
    "bloecke": [
     {
      "t": "p",
      "x": "So charakterisierst du Grenouille in der Klausur. Unterscheide immer: **direkte Charakterisierung** (der Erzähler sagt es) und **indirekte** (es zeigt sich im Verhalten)."
     },
     {
      "t": "tab",
      "kopf": [
       "Eigenschaft",
       "Woran man es sieht"
      ],
      "zeilen": [
       [
        "Genial",
        "Unvergleichlicher Geruchssinn. Er mischt Parfums ohne Rezept, nur nach der Nase (Baldini-Szene)."
       ],
       [
        "Gefühllos, ohne Mitleid",
        "Er tötet ohne Hass und ohne Lust. Die Mädchen sind für ihn nur Rohstoff."
       ],
       [
        "Zäh und genügsam",
        "Er überlebt Kindheit, Grimal und Milzbrand. Der Erzähler vergleicht ihn mit einer **Zecke**."
       ],
       [
        "Einzelgänger, menschenfeindlich",
        "Menschengeruch ekelt ihn. In der Höhle ist er glücklich, weil niemand da ist."
       ],
       [
        "Berechnend, geduldig",
        "Er spielt den unauffälligen Gesellen, wartet und plant die Morde in Grasse genau."
       ],
       [
        "Machthungrig",
        "Er will nicht geliebt werden wie ein Mensch, sondern alle beherrschen, wie ein Gott."
       ],
       [
        "Ohne Identität",
        "Er hat keinen Eigengeruch. Er weiß nicht, wer er ist, und kann sich selbst nicht lieben."
       ],
       [
        "Sprachlich arm",
        "Er spricht wenig. Wörter für Dinge, die man nicht riechen kann (z. B. Gewissen, Gott), bleiben ihm fremd."
       ]
      ]
     },
     {
      "t": "box",
      "art": "blau",
      "titel": "Satz für die Klausur",
      "x": [
       "Grenouille wird als Genie und Monster zugleich gezeichnet: Er besitzt eine einzigartige Begabung, setzt sie aber ohne jedes Mitgefühl ein und betrachtet andere Menschen nur als Mittel zu seinem Zweck."
      ]
     },
     {
      "t": "box",
      "art": "grau",
      "titel": "Äußeres",
      "x": [
       "Klein und unscheinbar, mit Narben von Krankheiten wie dem Milzbrand. Sein Name heißt auf Deutsch „Frosch“. Das Äußere unterstreicht, dass er außerhalb der Gemeinschaft steht."
      ]
     }
    ]
   },
   {
    "id": "entwicklung",
    "titel": "Grenouilles Entwicklung",
    "bloecke": [
     {
      "t": "p",
      "x": "Grenouille entwickelt sich als **Künstler**, aber nicht als **Mensch**. Genau das macht den Roman zu einer Parodie des Bildungsromans, in dem ein Held reift und seinen Platz findet."
     },
     {
      "t": "tab",
      "kopf": [
       "Stufe",
       "Was er will",
       "Wie er sich verändert"
      ],
      "zeilen": [
       [
        "1. Überleben (Kindheit bis Grimal)",
        "Nur am Leben bleiben",
        "Er kapselt sich ab wie eine Zecke und sammelt Gerüche."
       ],
       [
        "2. Erwachen (Mirabellenmädchen)",
        "Den schönsten Duft besitzen",
        "Er findet sein Ziel: größter Parfumeur aller Zeiten."
       ],
       [
        "3. Lehrzeit (Baldini)",
        "Das Handwerk lernen",
        "Vom Arbeitstier zum überlegenen Künstler. Krise, als er nicht alles destillieren kann."
       ],
       [
        "4. Rückzug (Höhle)",
        "Allein sein, Herr seiner Duftwelt",
        "Selbstvergötterung, dann der Schock: kein Eigengeruch."
       ],
       [
        "5. Maske (Montpellier)",
        "Einen Geruch für sich",
        "Er wird wahrgenommen und erkennt seine Macht und seinen Hass auf die Menschen."
       ],
       [
        "6. Werk (Grasse)",
        "Ein Duft, der alle zur Liebe zwingt",
        "Systematischer Mörder, geduldig und kalt."
       ],
       [
        "7. Triumph und Ekel (Richtplatz)",
        "Geliebt werden, Macht haben",
        "Er hat alles erreicht und fühlt nur Hass. Die Liebe gilt dem Duft, nicht ihm."
       ],
       [
        "8. Selbstauflösung (Paris)",
        "Nichts mehr",
        "Er gibt sich auf und lässt sich auffressen."
       ]
      ]
     },
     {
      "t": "box",
      "art": "blau",
      "titel": "Satz für die Klausur",
      "x": [
       "Grenouilles Weg ist eine Entwicklung ohne Reifung: Er perfektioniert seine Kunst bis zur Allmacht, bleibt aber innerlich leer, sodass sein größter Triumph in Ekel und Selbstzerstörung umschlägt."
      ]
     },
     {
      "t": "box",
      "art": "rot",
      "titel": "Falle",
      "x": [
       "Nicht schreiben, dass Grenouille am Ende „bereut“ oder „sich bessert“. Er erkennt nur, dass er nie als er selbst geliebt werden kann. Das ist keine moralische Einsicht."
      ]
     }
    ]
   },
   {
    "id": "beziehungen",
    "titel": "Grenouille und die anderen Figuren",
    "bloecke": [
     {
      "t": "h",
      "x": "Die drei Mutterfiguren (Kapitel 1, 2 und 4)"
     },
     {
      "t": "tab",
      "kopf": [
       "Figur",
       "Eigenschaften",
       "Einfluss auf Grenouille"
      ],
      "zeilen": [
       [
        "Leibliche Mutter",
        "Jung, abgestumpft, praktisch. Sie hat schon frühere Kinder sterben lassen und will auch ihn loswerden.",
        "Er erfährt von Anfang an keine Bindung. Sein Überleben ist sein erster „Sieg“ gegen einen Menschen."
       ],
       [
        "Amme Jeanne Bussie",
        "Abergläubisch, ängstlich. Sie lehnt ihn ab, weil er nicht riecht, und hält ihn für vom Teufel besessen.",
        "Er wird schon als Säugling wegen seiner Geruchlosigkeit verstoßen. Das Motiv der fehlenden Identität beginnt."
       ],
       [
        "Madame Gaillard",
        "Ohne Geruchssinn und ohne Gefühle, seit ihr Vater sie als Kind schlug. Korrekt, aber lieblos, alles ist Geschäft.",
        "Er wird versorgt, aber nie geliebt. Sie gibt ihn an Grimal ab, als kein Geld mehr kommt. Er lernt: Menschen sind nur Nutzen."
       ]
      ]
     },
     {
      "t": "box",
      "art": "blau",
      "titel": "Zusammenfassung",
      "x": [
       "Keine der drei Frauen gibt Grenouille Liebe. So wächst er ohne Bindung auf und lernt nie, andere als Menschen zu sehen. Das ist eine mögliche Erklärung für seine Gefühllosigkeit. Der Erzähler erklärt sie aber nie nur psychologisch, sondern zeigt Grenouille auch als „Monster“ von Geburt an."
      ]
     },
     {
      "t": "h",
      "x": "Weitere Figuren"
     },
     {
      "t": "tab",
      "kopf": [
       "Figur",
       "Rolle",
       "Beziehung zu Grenouille"
      ],
      "zeilen": [
       [
        "Pater Terrier",
        "Mönch, hält sich für aufgeklärt",
        "Er hat Angst vor dem schnüffelnden Säugling und schiebt ihn ab. Die Vernunft versagt vor dem Unheimlichen."
       ],
       [
        "Grimal",
        "Gerber, brutal",
        "Grenouille ist für ihn nur ein Werkzeug. Nach dem Verkauf ertrinkt er betrunken in der Seine."
       ],
       [
        "Baldini",
        "Alter Parfumeur, konservativ, ohne Ideen",
        "Lehrer und Ausbeuter zugleich. Beide nutzen sich gegenseitig. Baldini stirbt, als sein Haus einstürzt."
       ],
       [
        "Marquis de la Taillade-Espinasse",
        "Eitler Pseudowissenschaftler (Fluidum letale)",
        "Er benutzt Grenouille als Beweis seiner Theorie. Grenouille benutzt ihn, um zu überleben. Der Marquis verschwindet auf dem Pic du Canigou."
       ],
       [
        "Madame Arnulfi und Druot",
        "Witwe mit Werkstatt in Grasse, ihr Geselle",
        "Tarnung für Grenouille. Druot wird am Ende statt seiner hingerichtet."
       ],
       [
        "Laure Richis",
        "Rothaarige Tochter des Konsuls, schönster Duft",
        "Das Herzstück seines Parfums. Er „begehrt“ nur ihren Duft, nicht sie als Mensch."
       ],
       [
        "Antoine Richis",
        "Reicher Zweiter Konsul in Grasse, vernünftig, Vater von Laure",
        "Grenouilles **Gegenspieler**. Am Ende will er den Mörder seiner Tochter adoptieren."
       ]
      ]
     },
     {
      "t": "box",
      "art": "rot",
      "titel": "Muster, das du kennen musst",
      "x": [
       "Grimal, Baldini, Madame Gaillard und der Marquis gehen zugrunde oder verschwinden, sobald Grenouille sie verlassen hat. Grenouille tötet sie nicht. Der Erzähler zeigt so, dass sie nur Stationen auf seinem Weg waren."
      ]
     },
     {
      "t": "h",
      "x": "Richis und Grenouille: zwei Strategen"
     },
     {
      "t": "ul",
      "x": [
       "Richis ist der einzige, der wie der Mörder denkt. Er erkennt, dass der Täter schöne Mädchen „sammelt“ und dass Laure das letzte Stück sein muss.",
       "Beide planen kühl. Auch Richis benutzt seine Tochter: Er will sie schnell mit einem Adligen verheiraten, auch um selbst aufzusteigen.",
       "Richis steht für die **Vernunft der Aufklärung**. Dass gerade er auf dem Richtplatz dem Duft verfällt und Grenouille als Sohn annehmen will, zeigt, wie machtlos die Vernunft ist.",
       "Ironische Umkehr: Der Vater des Opfers bittet den Mörder um Verzeihung. Es entsteht eine falsche Vater-Sohn-Beziehung, die Grenouille nie hatte und nicht will."
      ]
     }
    ]
   },
   {
    "id": "deutung",
    "titel": "Motive und Deutung",
    "bloecke": [
     {
      "t": "tab",
      "kopf": [
       "Motiv",
       "Bedeutung"
      ],
      "zeilen": [
       [
        "Geruch, Duft",
        "**Leitmotiv**. Die Welt wird über Gerüche erzählt. Duft steht für Wesen, Verführung und Macht."
       ],
       [
        "Fehlender Eigengeruch",
        "Fehlende Identität. Grenouille ist für andere und für sich selbst „niemand“."
       ],
       [
        "Parfum als Maske",
        "Er kann sich jede Wirkung künstlich geben (unauffällig, mitleiderregend, liebenswert), bleibt dahinter aber unsichtbar."
       ],
       [
        "Tiervergleiche",
        "Zecke, Frosch, Hund: Sie entmenschlichen Grenouille, so wie er andere entmenschlicht."
       ],
       [
        "Religiöse Bilder",
        "Höhle als Schöpfungsparodie, Richtplatz wie eine Erlöser-Szene, Ende wie ein umgedrehtes Abendmahl."
       ]
      ]
     },
     {
      "t": "h",
      "x": "Deutungsansätze für den Schluss"
     },
     {
      "t": "ul",
      "x": [
       "**Kritik an der Aufklärung:** Die Vernünftigen (Terrier, Marquis, Richis, die Bürger) verfallen alle dem Irrationalen. Vernunft schützt nicht vor Verführung.",
       "**Parodie des Geniekults:** Seit dem Sturm und Drang gilt das Genie als Schöpfer eigener Regeln. Grenouille treibt das ins Monströse: Genie ohne Moral.",
       "**Verführung der Masse:** Die Richtplatzszene lässt an Diktatoren denken, die Massen manipulieren und verachten. Das ist eine Lesart, sie steht nicht wörtlich im Text.",
       "**Mensch ohne Liebe:** Wer nie geliebt wurde, kann nicht lieben und auch erzwungene Liebe nicht annehmen."
      ]
     }
    ]
   },
   {
    "id": "erzaehlen",
    "titel": "Erzähltechnik im Parfum",
    "bloecke": [
     {
      "t": "p",
      "x": "Geh in der Klausur die Punkte eures Blatts **„Analyse von epischen Texten“** der Reihe nach durch. So sieht das beim „Parfum“ aus:"
     },
     {
      "t": "tab",
      "kopf": [
       "Begriff",
       "Im Parfum",
       "Beispiel / Wirkung"
      ],
      "zeilen": [
       [
        "Erzählform",
        "Er-Erzählung (3. Person)",
        "Grenouille spricht nie als „ich“ zum Leser. Das schafft Abstand."
       ],
       [
        "Erzählverhalten",
        "**Auktorial**, mit personalen Phasen",
        "Der Erzähler weiß alles, kommentiert und deutet voraus. Bei den Düften erzählt er oft ganz aus Grenouilles Wahrnehmung."
       ],
       [
        "Erzählperspektive",
        "Innen- und Außensicht",
        "Wir erfahren Grenouilles Gerüche und Gedanken, sehen ihn aber auch von außen als Monster."
       ],
       [
        "Erzählerstandort",
        "Olympisch, distanziert",
        "Er überblickt das ganze Leben, z. B. den späteren Tod von Madame Gaillard."
       ],
       [
        "Erzählhaltung",
        "Ironisch, sarkastisch, distanziert-kritisch",
        "Gleich am Anfang zählt er Grenouille zu den „genialsten und abscheulichsten Gestalten“ seiner Zeit."
       ],
       [
        "Darbietungsform",
        "Vor allem **Erzählerbericht** und **Erzählkommentar**, wenig Figurenrede",
        "Szenisch wird es nur an wenigen Stellen, z. B. bei Baldini. Grenouille selbst spricht kaum."
       ],
       [
        "Zeitgestaltung",
        "Starke Raffung und Dehnung",
        "Sieben Jahre Höhle werden gerafft. Mord oder Richtplatz werden gedehnt erzählt."
       ],
       [
        "Vorausdeutung",
        "Häufig",
        "Der Erzähler nimmt den Tod von Nebenfiguren vorweg. Das zeigt seine Allwissenheit."
       ]
      ]
     },
     {
      "t": "box",
      "art": "rot",
      "titel": "Wichtig: der Unterschied zu eurer Musterlösung",
      "x": [
       "In M9 („Der Sandmann“) erzählt Nathanael als **Ich-Erzähler**, deshalb bleibt offen, was wirklich passiert. Im „Parfum“ steht ein **allwissender Erzähler** über allem. Er lässt keinen Zweifel am Geschehen, aber er bewertet es ironisch. Du kannst die Begriffe aus M9 also nutzen, musst aber andere Ergebnisse finden."
      ]
     },
     {
      "t": "box",
      "art": "blau",
      "titel": "Satz für die Klausur",
      "x": [
       "Der auktoriale Er-Erzähler berichtet aus einer olympischen Distanz und kommentiert das Geschehen ironisch. Gleichzeitig nimmt er immer wieder Grenouilles Innensicht ein, sodass der Leser die Welt über dessen Geruchssinn erlebt, sich aber wegen der Ironie nicht mit ihm identifiziert."
      ]
     },
     {
      "t": "h",
      "x": "Kommunikationsverhalten (Punkt auf eurem Blatt)"
     },
     {
      "t": "p",
      "x": "Achte bei Dialogen auf Redeanteile und Positionen. Bei Baldini spricht Grenouille anfangs fast nichts und ist **inferior**. Durch seine Probe wird er **superior**: Baldini muss ihn anerkennen. Die Kommunikation ist fast immer **asymmetrisch**."
     }
    ]
   },
   {
    "id": "schreiben",
    "titel": "So schreibst du die Analyse",
    "bloecke": [
     {
      "t": "h",
      "x": "Die 6 Arbeitsschritte (Basislexikon)"
     },
     {
      "t": "ol",
      "x": [
       "**Verstehenshypothese** gleich nach dem ersten Lesen notieren. Die ersten Einfälle sind oft die besten.",
       "**Text aspektorientiert untersuchen**: passende Aspekte wählen, z. B. Erzählverhalten, Figuren, Zeit, Raum, Motive, Sprache.",
       "**These formulieren**: ein prägnanter Satz als „roter Faden“.",
       "**Gliederung erstellen**: dafür genug Zeit einplanen, dann fällt das Schreiben leichter.",
       "**Klausur schreiben**: jeden Absatz nach dem Schreiben einmal lesen.",
       "**Überarbeiten**: am Ende auf sachliche Richtigkeit und roten Faden achten."
      ]
     },
     {
      "t": "h",
      "x": "Aufbau (Blatt „Analyse von epischen Texten“ und M9)"
     },
     {
      "t": "tab",
      "kopf": [
       "Teil",
       "Inhalt"
      ],
      "zeilen": [
       [
        "1. Einleitung",
        "Autor, Titel, Textsorte, Erscheinungsjahr, **Thema** des Romans, Einordnung des Auszugs, **Deutungshypothese**. Attraktiv einleiten: „Anklopfen, nicht die Tür eintreten.“"
       ],
       [
        "2. Inhaltsangabe",
        "Kurz, im Präsens, ohne Zitate, ohne Wertung. Indirekte Rede im Konjunktiv."
       ],
       [
        "3. Analyse",
        "**Kontextualisierung** (Was führt zur Szene? Welche Folgen hat sie?), **Aufbau** (Sinnabschnitte mit Zeilen, Höhe- und Wendepunkt, Wechsel der Darbietungsform), **Erzählsystem**, **Figuren und Beziehungen**, **Sprache** (Stilmittel, Wortwahl, Syntax)."
       ],
       [
        "4. Schluss",
        "Gesamtaussage auf den Punkt bringen, Hypothese bestätigen, Bedeutung der Szene für den ganzen Roman. Eventuell kurz sagen, wie es weitergeht."
       ]
      ]
     },
     {
      "t": "h",
      "x": "Regeln aus „Hinweise zur Interpretation“"
     },
     {
      "t": "ul",
      "x": [
       "Interpretationstempus ist **Präsens**.",
       "Richtig zitieren: kurz, in Anführungszeichen, mit Zeilenangabe (Z. 12) oder Seite.",
       "**Keine persönliche Wertung im Analyseteil.**",
       "**Keine langen Nacherzählungen!**",
       "Fachbegriffe verwenden. Sie sorgen für Eindeutigkeit und Abstand.",
       "Textphänomene bündeln (z. B. alle Tiervergleiche in einem Absatz).",
       "Form immer mit Inhalt verbinden: nicht nur „hier ist eine Metapher“, sondern **was sie bewirkt**.",
       "Im Schluss reicht „Der Text hat mir gefallen“ nicht. Zeig, wie du das Gelesene einordnest."
      ]
     },
     {
      "t": "box",
      "art": "blau",
      "titel": "Der Dreischritt für jede Beobachtung",
      "x": [
       "**Behaupten** (Der Erzähler wertet Grenouille ab) → **Belegen** (er nennt ihn „…“, Z. x) → **Deuten** (Dadurch bleibt der Leser auf Distanz und …)."
      ]
     },
     {
      "t": "h",
      "x": "Formulierungsbausteine"
     },
     {
      "t": "ul",
      "x": [
       "Einleitung: „In dem 1985 erschienenen Roman „Das Parfum. Die Geschichte eines Mörders“ von Patrick Süskind geht es um …“",
       "Einordnung: „Der vorliegende Auszug stammt aus dem dritten Teil des Romans. Zuvor …“",
       "Hypothese: „Die Szene zeigt, wie … Es ist anzunehmen, dass …“",
       "Analyse: „Auffällig ist …“, „Dies wird besonders deutlich, wenn …“, „Dadurch wird verdeutlicht/unterstrichen, dass …“",
       "Erzähler: „Der auktoriale Erzähler kommentiert … ironisch, indem er …“",
       "Überleitung: „Neben dem Erzählverhalten trägt auch die Sprache dazu bei, …“",
       "Schluss: „Insgesamt lässt sich festhalten, dass … Damit bestätigt sich die eingangs formulierte Hypothese …“"
      ]
     }
    ]
   },
   {
    "id": "sprache",
    "titel": "Stilmittel und ihre Wirkung",
    "bloecke": [
     {
      "t": "p",
      "x": "Die Definitionen von eurem Blatt „Rhetorische Figuren“, dazu wo du sie im „Parfum“ findest."
     },
     {
      "t": "tab",
      "kopf": [
       "Figur",
       "Definition",
       "Im Parfum / Wirkung"
      ],
      "zeilen": [
       [
        "Akkumulation / Aufzählung",
        "Häufung von Wörtern zu einem Thema",
        "Gestank von Paris am Anfang: überwältigt den Leser wie die Gerüche."
       ],
       [
        "Hyperbel",
        "Starke Übertreibung",
        "Grenouille als eine der genialsten Gestalten seiner Zeit, seine Nase als einzigartig: macht ihn zur Ausnahmefigur, oft ironisch."
       ],
       [
        "Vergleich",
        "Verbindung mit „wie“, „als ob“",
        "Grenouille wie eine Zecke: zeigt Zähigkeit und Abkapselung."
       ],
       [
        "Metapher",
        "Wort im übertragenen Sinn",
        "Grenouilles Duftwelt in der Höhle als eigenes Reich, in dem er herrscht: Duft wird zur Macht."
       ],
       [
        "Personifikation",
        "Dinge werden vermenschlicht",
        "Düfte erscheinen wie Wesen, die locken und rufen: Gerüche wirken wie handelnde Figuren."
       ],
       [
        "Synästhesie",
        "Verbindung verschiedener Sinne",
        "Düfte wie Musik oder Farben: Die Sprache hat für Gerüche zu wenige Wörter."
       ],
       [
        "Antithese",
        "Gegensatz",
        "Genie und Abscheu, Gestank und Duft, Liebe und Hass auf dem Richtplatz."
       ],
       [
        "Ironie",
        "Das Gegenteil ist gemeint",
        "Die Menschen fressen ihn „aus Liebe“ und sind danach glücklich."
       ],
       [
        "Klimax",
        "Steigerung, oft dreigliedrig",
        "Die Wirkung des Parfums auf dem Richtplatz steigert sich bis zur Orgie."
       ],
       [
        "Oxymoron / Paradoxon",
        "Widerspruch in sich",
        "Der Mörder erscheint der Menge auf dem Richtplatz als Engel und Unschuldiger."
       ],
       [
        "Symbol",
        "Sinnbild für etwas Allgemeines",
        "Der fehlende Eigengeruch steht für fehlende Identität."
       ],
       [
        "Rhetorische Frage, Anapher, Parallelismus, Ellipse",
        "Siehe Blatt",
        "Achte darauf in Erzählerkommentaren und in Grenouilles Gedanken."
       ]
      ]
     },
     {
      "t": "box",
      "art": "rot",
      "titel": "Fehler, der Punkte kostet",
      "x": [
       "Nur Stilmittel aufzählen. Ohne Zitat und ohne Wirkung zählt es kaum. Immer: Was? Wo? Wozu?"
      ]
     }
    ]
   },
   {
    "id": "muster",
    "titel": "Musterbausteine: Mirabellen-Szene",
    "bloecke": [
     {
      "t": "p",
      "x": "Beispiel, wie deine Absätze klingen können. **Bausteine lernen, nicht auswendig abschreiben.** Zeilenangaben fehlen hier, weil du sie am Klausurtext einsetzt."
     },
     {
      "t": "box",
      "art": "blau",
      "titel": "Einleitung",
      "x": [
       "In Patrick Süskinds 1985 erschienenem Roman „Das Parfum. Die Geschichte eines Mörders“ geht es um Jean-Baptiste Grenouille, der ohne Eigengeruch, aber mit einem einzigartigen Geruchssinn geboren wird und mit einem Duft die Liebe aller Menschen erzwingen will. Der vorliegende Auszug aus dem ersten Teil schildert seinen ersten Mord an dem Mirabellenmädchen. Die Szene zeigt, dass Grenouille andere Menschen nur als Träger von Düften wahrnimmt, und markiert zugleich den Wendepunkt, an dem er sein Lebensziel findet."
      ]
     },
     {
      "t": "box",
      "art": "blau",
      "titel": "Erzählsystem",
      "x": [
       "Der Auszug wird von einem auktorialen Er-Erzähler vermittelt, der jedoch weitgehend Grenouilles Innensicht einnimmt. Der Leser verfolgt den Duft gleichsam mit Grenouilles Nase. Dass das Mädchen als Mensch kaum beschrieben wird, ihr Geruch dagegen ausführlich, macht deutlich, wie sehr Grenouille sie auf ihren Duft reduziert. Zugleich hält der Erzähler durch seine nüchterne, beinahe beiläufige Darstellung des Mordes Distanz. Diese Kälte spiegelt Grenouilles Gefühllosigkeit und verhindert, dass der Leser mit ihm sympathisiert."
      ]
     },
     {
      "t": "box",
      "art": "blau",
      "titel": "Figur",
      "x": [
       "Grenouille handelt nicht aus Hass oder Lust, sondern allein aus dem Wunsch, den Duft vollständig zu besitzen. Nach der Tat empfindet er keine Schuld, sondern zum ersten Mal Glück. Damit wird deutlich, dass ihm moralische Maßstäbe völlig fehlen."
      ]
     },
     {
      "t": "box",
      "art": "blau",
      "titel": "Schluss",
      "x": [
       "Insgesamt erweist sich die Szene als Schlüsselstelle des Romans: Aus dem bloßen Überlebenskünstler wird ein Künstler mit Ziel, der dafür über Leichen geht. Der erste Mord nimmt bereits die späteren Morde in Grasse vorweg und bestätigt die Hypothese, dass Grenouille Menschen nur als Rohstoff für seine Kunst betrachtet."
      ]
     }
    ]
   },
   {
    "id": "check",
    "titel": "Checkliste für morgen",
    "bloecke": [
     {
      "t": "ul",
      "x": [
       "☐ Operatoren der Aufgabe markiert (analysieren, interpretieren, charakterisieren …)",
       "☐ Text zweimal gelesen, Sinnabschnitte mit Zeilen am Rand",
       "☐ Hypothese in einem Satz notiert",
       "☐ Gliederung steht, bevor ich schreibe",
       "☐ Einleitung: Autor, Titel, 1985, Roman, Thema, Einordnung, Hypothese",
       "☐ Inhaltsangabe kurz, Präsens, keine Zitate",
       "☐ Kontext: Was passiert davor, was danach?",
       "☐ Erzählform, Erzählverhalten, Perspektive, Standort, Haltung, Darbietungsform",
       "☐ Figur und Beziehungen mit direkter und indirekter Charakterisierung",
       "☐ Jedes Stilmittel mit Zitat und Wirkung",
       "☐ Keine eigene Wertung im Analyseteil",
       "☐ Schluss: Bedeutung der Szene für den Roman, Hypothese geprüft",
       "☐ Am Ende: Zeitform Präsens, Zeilenangaben, Rechtschreibung"
      ]
     },
     {
      "t": "box",
      "art": "rot",
      "titel": "Die häufigsten Fallen",
      "x": [
       "Nacherzählen statt analysieren. Autor und Erzähler verwechseln („Süskind sagt …“ statt „der Erzähler …“). Den Erzähler „personal“ nennen, nur weil er Grenouilles Sicht zeigt: er bleibt auktorial. Stilmittel ohne Wirkung."
      ]
     }
    ]
   }
  ]
 }
};

// ---------- Anzeige ----------
// Nutzt esc() aus app.js. Die Leseansicht läuft im selben Vollbild wie die Lernsets
// (lernset.ansicht = "lesen"), siehe lernset.js.

// Text sicher einsetzen, **fett** erlauben
function stoffText(text) {
  return esc(text).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
}

function stoffBlockHtml(b) {
  if (b.t === "p") return `<p class="stoff-absatz">${stoffText(b.x)}</p>`;
  if (b.t === "h") return `<h4 class="stoff-zwischen">${stoffText(b.x)}</h4>`;
  if (b.t === "ul" || b.t === "ol") {
    return `<${b.t} class="stoff-liste">${b.x.map((x) => `<li>${stoffText(x)}</li>`).join("")}</${b.t}>`;
  }
  if (b.t === "box") {
    return `
      <div class="stoff-box ${esc(b.art)}">
        <strong>${stoffText(b.titel)}</strong>
        ${b.x.map((x) => `<p>${stoffText(x)}</p>`).join("")}
      </div>`;
  }
  if (b.t === "tab") {
    // Auf dem Handy als Karten: erste Spalte als Titel, die anderen mit Beschriftung
    return `
      <div class="stoff-tabelle">
        ${b.zeilen.map((zeile) => `
          <div class="stoff-zeile">
            <b class="stoff-zeile-titel">${stoffText(zeile[0])}</b>
            ${zeile.slice(1).map((zelle, i) => `
              <p>${b.kopf[i + 1] ? `<span class="stoff-label">${esc(b.kopf[i + 1])}</span>` : ""}${stoffText(zelle)}</p>`).join("")}
          </div>`).join("")}
      </div>`;
  }
  return "";
}

// Ganze Übersicht: Kapitel zum Auf- und Zuklappen
function lernstoffHtml(name, zurueckZumSet) {
  const stoff = LERNSTOFF[name];
  if (!stoff) return "";
  return `
    <div class="quiz-leiste">
      <button class="text-knopf" data-aktion="${zurueckZumSet ? "lernset-uebersicht" : "lernset-schliessen"}">${zurueckZumSet ? "‹ Quiz" : "Schließen"}</button>
      <span class="quiz-zaehler">${esc(stoff.fach)} · ${stoff.kapitel.length} Kapitel</span>
    </div>

    <div class="quiz-inhalt wechsel stoff">
      <p class="timer-phase">Lernübersicht</p>
      <h2 class="quiz-frage">${esc(stoff.titel)}</h2>
      <p class="hinweis stoff-unter">${esc(stoff.untertitel)}</p>

      <div class="stoff-kapitel-liste">
        ${stoff.kapitel.map((k, i) => `
          <details class="stoff-kapitel" ${i === 0 ? "open" : ""}>
            <summary><span class="stoff-nr">${i + 1}</span><span>${esc(k.titel)}</span></summary>
            <div class="stoff-inhalt">${k.bloecke.map(stoffBlockHtml).join("")}</div>
          </details>`).join("")}
      </div>
    </div>`;
}

// Zeilen für die Fachseite (über den Quiz-Sets)
function lernstoffZeilenHtml(fachName) {
  return Object.entries(LERNSTOFF)
    .filter(([, s]) => fachName.toLowerCase().startsWith(s.fach.toLowerCase()))
    .map(([name, s]) => `
      <button class="thema lernset-zeile" data-aktion="lernstoff-auf" data-stoff="${esc(name)}">
        <span class="punkte-pill">📖</span>
        <span class="thema-text">${esc(s.titel)}<small class="aufgabe-meta">${s.kapitel.length} Kapitel · zum Durchlesen</small></span>
        ${SYMBOL.pfeil}
      </button>`).join("");
}
