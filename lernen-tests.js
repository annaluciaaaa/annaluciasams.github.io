/* Lernseiten vor den Wochentests 6, 7, 8: Grundsätze, Merksätze, Fallen, Selbsttest, Checkliste.
   Route #/java/livetest/lernen/06|07|08. Beispielausgaben mit Java 25 geprüft. */
(function(){
var R=String.raw;
var L={
"06":{titel:"Arrays & Methoden",kurz:"Arrays anlegen, durchlaufen, an Methoden übergeben, neue Arrays zurückgeben, Werte verfolgen.",
kap:[
{h:"Array anlegen und zugreifen",
p:"Ein Array ist eine Reihe von Plätzen <b>gleichen Typs</b>. Die Länge wird beim Erzeugen festgelegt und ist danach <b>nicht mehr änderbar</b>. Neue Arrays sind mit 0 (bzw. false, null) gefüllt.",
code:R`int[] a = new int[4];         // [0, 0, 0, 0]
int[] b = {3, 0, 2};          // mit Werten – nur bei der Deklaration!
a = new int[] {1, 2};         // später neu zuweisen: new int[] {…}
IO.println(b[0]);             // 3   (erster Platz)
IO.println(b[b.length - 1]);  // 2   (letzter Platz)
IO.println(b.length);         // 3   (ohne Klammern!)`,
merke:"Länge n → Indizes 0 bis n − 1. Array: <code>a.length</code> ohne Klammern – String: <code>s.length()</code> mit Klammern.",
falle:["<code>a[a.length]</code> → Laufzeitfehler (Index außerhalb)","<code>a = {1, 2};</code> → Compilerfehler, richtig: <code>a = new int[] {1, 2};</code>","<code>new int[]</code> ohne Länge und ohne Werte → Compilerfehler","<code>a.length = 5;</code> → Compilerfehler, die Länge ist fix"],
frage:["Gültig? <code>int[] a; a = {4, 5};</code>","Nein. <code>{…}</code> allein geht nur direkt bei der Deklaration (<code>int[] a = {4, 5};</code>). Später: <code>a = new int[] {4, 5};</code>"]},
{h:"Durchlaufen: for oder for-each",
p:"Mit der <b>Index-Schleife</b> kannst du lesen und schreiben. Die <b>for-each-Schleife</b> gibt dir nacheinander eine <b>Kopie</b> jedes Elements – nur zum Lesen.",
code:R`for (int i = 0; i < a.length; i++)   // < und nicht <= !
  a[i] = a[i] * 2;                   // schreiben geht

int sum = 0;
for (int el : a)                     // el = Kopie von a[i]
  sum += el;                         // lesen: perfekt

for (int el : a)
  el = 0;                            // ändert NICHTS am Array!`,
merke:"for-each = Fotokopie. Auf der Kopie herumschreiben ändert das Original nicht.",
falle:["<code>i <= a.length</code> → ein Durchlauf zu viel → Laufzeitfehler","for-each, um Werte zu ändern → logischer Fehler (kommt in „Fehler finden“-Fragen oft vor)"],
frage:["Was steht nach <code>int[] a = {1, 2}; for (int el : a) el = el * 10;</code> in a?","Immer noch {1, 2}. el ist nur eine Kopie."]},
{h:"Array-Variablen sind Zeiger",
p:"Eine Array-Variable enthält nicht die Werte, sondern einen <b>Zeiger</b> (eine Adresse) auf das Array. <code>b = a</code> kopiert nur den Zeiger – danach gibt es <b>ein</b> Array mit zwei Namen.",
code:R`int[] a = {1, 2, 3};
int[] b = a;          // kein neues Array!
b[0] = 99;            // a[0] ist jetzt auch 99
int[] c = {99, 2, 3};
IO.println(a == b);              // true  (gleicher Zeiger)
IO.println(a == c);              // false (anderes Array)
IO.println(Arrays.equals(a, c)); // true  (gleicher Inhalt)`,
merke:"Array-Variable = Adresse, nicht Inhalt. Zeichne dir Kästchen und Pfeile: new erzeugt ein Kästchen, = biegt nur Pfeile um.",
falle:["== bei Arrays vergleicht Zeiger, nicht Inhalte","„Kopie“ mit <code>b = a</code> ist keine Kopie – echte Kopie: neues Array + Schleife"],
frage:["<code>int[] a = {5, 1}; int[] b = a; b[1] = a[0] + 1;</code> – was ist a[1]?","6. a und b zeigen auf dasselbe Array."]},
{h:"Arrays an Methoden übergeben (sehr wichtig!)",
p:"Java übergibt immer <b>Kopien der Werte</b> (call-by-value). Bei int ist das eine Kopie der Zahl, bei einem Array eine Kopie des <b>Zeigers</b>. Deshalb gilt:",
code:R`void f(int[] a, int x) {
  a[0] = 0;              // ✔ wirkt beim Aufrufer (gleiches Array)
  x = 0;                 // ✘ wirkt nicht (x ist eine Kopie)
  a = new int[] {9, 9};  // ✘ nur der lokale Pfeil zeigt woanders hin
  a[1] = 7;              // ✘ betrifft nur noch das neue Array
}

int[] c = {2, 3};
int d = 4;
f(c, d);
IO.println(c[0] + " " + c[1] + " " + d);   // 0 3 4`,
merke:"<code>a[i] = …</code> wirkt draußen. <code>a = …</code> und <code>x = …</code> wirken nur drinnen.",
falle:["Glauben, dass <code>b = 0</code> in der Methode die Variable des Aufrufers ändert","Übersehen, dass nach <code>a = new …</code> alle weiteren Änderungen nur das neue Array betreffen"],
frage:["<code>void g(int[] a, int n) { a[1] = n; n = 100; }</code> – nach <code>int[] p = {5, 6, 7}; int n = 2; g(p, n);</code>: was ist p[1] + n?","4. p[1] wird 2 (Element geändert), n bleibt 2 (Kopie): 2 + 2."]},
{h:"Neues Array zurückgeben – das Rezept",
p:"Methoden wie removeLast, append oder insertAt bauen ein <b>neues</b> Array. Immer drei Schritte:",
liste:["<b>Länge</b> des Ergebnisses überlegen und <code>int[] r = new int[…];</code>","<b>Wohin wandert jedes Element?</b> (gleicher Index, eins nach vorne, eins nach hinten, gespiegelt)","<code>return r;</code> – das neue Array zurückgeben (Rückgabetyp <code>int[]</code>)"],
tabelle:[["Methode","Länge von r","Kopieren"],["removeLast","arr.length − 1","r[i] = arr[i] für i < arr.length − 1"],["removeFirst","arr.length − 1","ab i = 1: r[i − 1] = arr[i]"],["append(x)","arr.length + 1","alles kopieren, dann r[arr.length] = x"],["addFront(x)","arr.length + 1","r[0] = x, dann r[i + 1] = arr[i]"],["umgekehrt","arr.length","r[arr.length − 1 − i] = arr[i]"]],
code:R`int[] removeLast(int[] arr) {
  int[] r = new int[arr.length - 1];
  for (int i = 0; i < arr.length - 1; i++)
    r[i] = arr[i];
  return r;
}`,
merke:"Länge – Wohin? – return. Wenn die Länge vorher unbekannt ist (z. B. „nur gerade Zahlen“): erst zählen, dann anlegen, dann füllen.",
falle:["<code>return {1, 2};</code> → Compilerfehler, richtig <code>return new int[] {1, 2};</code>","Rückgabetyp <code>int</code> statt <code>int[]</code>","Index-Verschiebung vergessen (<code>r[i]</code> statt <code>r[i − 1]</code> bei removeFirst)"],
frage:["Lücken für addFront: <code>int[] r = new int[___]; r[0] = ___; … r[___] = arr[i];</code>","arr.length + 1, x, i + 1"]},
{h:"Werte verfolgen (Ausgabe-Fragen)",
p:"Bei Ausgabe-Fragen <b>nicht im Kopf rechnen</b>, sondern eine Tabelle machen: eine Zeile pro Durchlauf, mit i und dem ganzen Array. Wichtig: Ein im letzten Durchlauf geänderter Wert wird im nächsten <b>schon benutzt</b>.",
code:R`int[] a = {3, 0, 2};
for (int i = 0; i < a.length - 1; i++)    // vorwärts
  a[i + 1] = a[i] * 2;
// i=0: a = {3, 6, 2}   i=1: a = {3, 6, 12}
IO.println(a[2] - a[0]);                  // 9

int[] b = {3, 0, 2};
for (int i = b.length - 1; i > 0; i--)    // rückwärts
  b[i - 1] = b[i] * 2;
// i=2: b = {3, 4, 2}   i=1: b = {8, 4, 2}
IO.println(b[2] + b[0]);                  // 10`,
merke:"Tabelle statt Kopf. Erst schauen: läuft die Schleife vorwärts oder rückwärts, und wo hört sie auf (< length − 1? > 0?).",
falle:["Mit den alten statt den schon geänderten Werten weiterrechnen","<code>IO.println(a[2] + a[0])</code> addiert Zahlen; erst mit einem String davor wird angehängt"],
frage:["<code>int[] e = {4, 1, 6}; int s = 0; for (…) { s = s + e[i]; e[i] = s % 5; }</code> – wie sieht e danach aus?","{4, 0, 1}: s wird 4, 5, 11, die Reste mod 5 sind 4, 0, 1."]},
{h:"Standardmuster zum Auswendigkönnen",
p:"Diese fünf Bausteine kommen in fast jeder Aufgabe vor:",
code:R`// Summe
int sum = 0;
for (int el : a) sum += el;

// Maximum – mit a[0] beginnen, nicht mit 0!
int max = a[0];
for (int i = 1; i < a.length; i++)
  if (a[i] > max) max = a[i];

// Zählen
int n = 0;
for (int el : a) if (el > x) n++;

// Suchen: Position oder -1
for (int i = 0; i < a.length; i++)
  if (a[i] == x) return i;
return -1;          // erst NACH der Schleife!

// Tauschen mit Hilfsvariable
int h = a[i]; a[i] = a[j]; a[j] = h;`,
merke:"Summe ab 0 · Maximum ab a[0] · Zähler ab 0 · return -1 erst nach der Schleife · Tauschen braucht h.",
falle:["Maximum mit 0 starten → falsch bei lauter negativen Zahlen","<code>return -1</code> (oder <code>return false</code>) innerhalb der Schleife im else → bricht nach dem ersten Element ab"],
frage:["Warum steht <code>return false;</code> bei „enthält das Array x?“ nach der Schleife?","Weil man erst nach dem letzten Element weiß, dass x nicht vorkommt. Gefunden → sofort return true."]}],
check:["Ich weiß, welche Indizes ein Array der Länge n hat.","Ich kann {…}, new int[n] und new int[] {…} richtig einsetzen.","Ich weiß, dass for-each nichts am Array ändert.","Ich kann erklären, warum b = a kein neues Array ist.","Ich weiß, was eine Methode am übergebenen Array ändern kann und was nicht.","Ich kann removeLast/removeFirst/append ohne Hilfe schreiben.","Ich mache bei Ausgabe-Fragen eine Tabelle pro Durchlauf.","Ich kann Summe, Maximum, Zählen, Suchen und Tauschen aus dem Kopf."]},

"07":{titel:"2D-Arrays & Klassen mit Arrays",kurz:"Matrizen durchlaufen und verfolgen, Klassen mit Array-Attributen, Strings vergleichen, Fehler finden.",
kap:[
{h:"2D-Array = Array von Zeilen",
p:"<code>int[][] m</code> ist ein Array, dessen Elemente selbst int-Arrays (Zeilen) sind. Zuerst kommt immer die <b>Zeile</b>, dann die <b>Spalte</b>.",
code:R`int[][] m = new int[3][4];      // 3 Zeilen, 4 Spalten, alles 0
int[][] k = {{1, 2, 3}, {4, 5}}; // Zeilen dürfen verschieden lang sein
IO.println(m.length);     // 3  = Anzahl Zeilen
IO.println(m[0].length);  // 4  = Länge der Zeile 0
IO.println(k[1][0]);      // 4  = Zeile 1, Spalte 0

int[][] v = new int[3][];  // nur Zeilenanzahl – Zeilen sind noch null!
v[0] = new int[5];         // Zeile 0 selbst erzeugen`,
merke:"m[Zeile][Spalte] – „erst runter, dann rüber“. m.length = Zeilen, m[i].length = Spalten der Zeile i.",
falle:["<code>new int[][3]</code> → Compilerfehler (die erste Dimension muss angegeben sein)","Nach <code>new int[3][]</code> sofort <code>v[0][0] = 1</code> → NullPointerException","Bei verschieden langen Zeilen <code>m[0].length</code> statt <code>m[i].length</code> in der inneren Schleife"],
frage:["<code>int[][] v = new int[3][]; for (i…) v[i] = new int[i + 1];</code> – wie viele int-Plätze gibt es insgesamt?","1 + 2 + 3 = 6."]},
{h:"Matrix durchlaufen: Zeilen, Spalten, Diagonalen",
p:"Zwei geschachtelte Schleifen: außen die Zeilen (i), innen die Spalten (j). Je nachdem, <b>wohin</b> du summierst, bekommst du Zeilen- oder Spaltensummen.",
code:R`for (int i = 0; i < m.length; i++)          // Zeilen
  for (int j = 0; j < m[i].length; j++)     // Spalten der Zeile i
    IO.print(m[i][j] + " ");

zeile[i]  += m[i][j];   // Zeilensumme: Ergebnis-Länge m.length
spalte[j] += m[i][j];   // Spaltensumme: Ergebnis-Länge m[0].length`,
tabelle:[["Bedingung (quadratisch, n = m.length)","bedeutet"],["i == j","Hauptdiagonale ↘"],["i + j == n − 1","Nebendiagonale ↙"],["j > i","oberhalb der Hauptdiagonale"],["j < i","unterhalb der Hauptdiagonale"]],
merke:"Haupt-Diagonale: gleich (i == j). Neben-Diagonale: Summe ist n − 1. Spaltensumme: der Index der Ergebnisliste ist j.",
falle:["Spaltensumme mit <code>s[i]</code> statt <code>s[j]</code>","Länge des Spaltensummen-Arrays: m[0].length, nicht m.length"],
frage:["Welche Elemente einer 4×4-Matrix erfüllen i + j == 3?","m[0][3], m[1][2], m[2][1], m[3][0] – die Nebendiagonale."]},
{h:"Matrix-Methoden verfolgen",
p:"Wie bei Test 6: Tabelle machen. Zwei Tricks, die bei „transform“-Fragen helfen:",
liste:["Auf der Hauptdiagonale ist <code>m[i][j]</code> und <code>m[j][i]</code> <b>dasselbe Element</b> → <code>m[i][j] - m[j][i]</code> ist dort immer 0.","Tauschen mit dem Spiegel-Element <code>m[j][i]</code> nur für <code>j > i</code> → Transponieren. Mit allen i ≠ j würde jedes Paar zweimal getauscht – am Ende unverändert.","Die Methode bekommt einen Zeiger: Änderungen an m sieht der Aufrufer (wie bei 1D-Arrays)."],
code:R`void t(int[][] m) {
  for (int i = 0; i < m.length; i++)
    for (int j = 0; j < m[i].length; j++)
      if (j > i) {
        int h = m[i][j]; m[i][j] = m[j][i]; m[j][i] = h;
      }
}
// [1 2 3]      [1 4 7]
// [4 5 6]  →   [2 5 8]
// [7 8 9]      [3 6 9]`,
merke:"Erst die Bedingung lesen (welche Felder werden überhaupt angefasst?), dann nur diese Felder ändern. Alles andere bleibt stehen.",
falle:["Felder ändern, die die Bedingung gar nicht erfüllen","Übersehen, dass eine Zuweisung an m[j][i] ein Feld betrifft, das später noch gelesen wird"],
frage:["Was passiert mit der Hauptdiagonale bei <code>if (i == j) m[i][j] = m[i][j] - m[j][i];</code>?","Alle Diagonalelemente werden 0 (x − x)."]},
{h:"Klassen mit Array-Attributen",
p:"Eine Klasse kann Arrays als Attribute haben. Wichtig: Das Objekt entsteht mit new, die Arrays darin sind aber anfangs <b>null</b> – sie müssen eigens erzeugt werden.",
code:R`class StudentGrades {
  String[] courses;
  int[] grades;
}

StudentGrades s = new StudentGrades();   // courses und grades sind null
s.courses = new String[] {"EP", "DR"};
s.grades  = new int[] {2, 1};
IO.println(s.grades[1]);       // 1
IO.println(s.courses.length);  // 2`,
merke:"Objekt.Attribut[Index] – erst der Punkt (zum Attribut), dann die eckige Klammer (zum Element): <code>s.grades[i]</code>.",
falle:["<code>s[i].grades</code> → Compilerfehler (s ist kein Array)","<code>s.grades[0] = 1</code>, bevor grades ein Array zugewiesen wurde → NullPointerException","<code>String x = new StudentGrades();</code> → Typen passen nicht (Compilerfehler)"],
frage:["Wie greifst du auf die Note der zweiten LV zu?","s.grades[1]"]},
{h:"Strings vergleichen & parallele Arrays",
p:"Strings werden mit <code>equals</code> verglichen, <b>nie mit ==</b> (== vergleicht Zeiger). Bei <b>parallelen Arrays</b> gehört <code>courses[i]</code> zu <code>grades[i]</code> – dann brauchst du eine Index-Schleife.",
code:R`int gradeOf(StudentGrades s, String course) {
  for (int i = 0; i < s.courses.length; i++)
    if (s.courses[i].equals(course))
      return s.grades[i];          // gleicher Index!
  return -1;
}

// „Ist jede LV von s1 auch in s2?“ – suchen mit Laufvariable außen
for (String c1 : s1.courses) {
  int i = 0;
  for (; i < s2.courses.length; i++)
    if (c1.equals(s2.courses[i])) break;
  if (i == s2.courses.length) return false;   // nicht gefunden
}
return true;`,
merke:"Strings: equals. Zwei Arrays mit gleichem Index → for mit i, nicht for-each. Nicht gefunden = Schleife lief ganz durch (i == length).",
falle:["<code>if (a == \"EP\")</code> → logischer Fehler","for-each über courses, wenn man den Index für grades braucht"],
frage:["Woran erkennt man in checkCourses, dass c1 nicht gefunden wurde?","Die innere Schleife lief bis zum Ende, also ist i == c2s.length."]},
{h:"Fehler finden: drei Arten",
p:"Bei „Markieren Sie jedes Codestück mit Fehler“ zählt jede Art von Fehler:",
tabelle:[["Art","erkennbar an","Beispiele"],["Syntax-/Compilerfehler","Code ist so kein gültiges Java","falscher Typ (String = new StudentGrades()), s[i].grades, new int[][3], fehlendes return"],["Laufzeitfehler","kompiliert, stürzt aber ab","Index außerhalb (i <= length), Zugriff auf null (grades nie erzeugt)"],["Logischer Fehler","läuft, macht aber das Falsche","for-each zum Ändern, == bei Strings, Kommentar sagt etwas anderes als der Code"]],
merke:"Pro Codestück drei Fragen: Kompiliert es? Stürzt es ab? Tut es, was der Kommentar sagt?",
falle:["Nur nach Syntaxfehlern suchen und logische Fehler übersehen","Korrekte Stücke ankreuzen – falsche Kreuze ziehen Punkte ab"],
frage:["Fehler? <code>void resetGrades(StudentGrades s) { for (int g : s.grades) g = 0; }</code>","Ja, logischer Fehler: g ist eine Kopie, die Noten bleiben unverändert."]}],
check:["Ich weiß, dass m.length die Zeilen und m[i].length die Spalten sind.","Ich kann ein 2D-Array mit zwei Schleifen durchlaufen.","Ich kann Zeilen- und Spaltensummen unterscheiden.","Ich kenne die Bedingungen für Haupt- und Nebendiagonale.","Ich kann eine Matrix-Methode mit Tabelle verfolgen.","Ich weiß, dass Arrays in einem neuen Objekt null sind.","Ich schreibe s.grades[i] und nicht s[i].grades.","Ich vergleiche Strings mit equals.","Ich erkenne Syntax-, Laufzeit- und logische Fehler."]},

"08":{titel:"Vererbung",kurz:"extends, super, private in der Oberklasse, Überschreiben, dynamisches Binden, Listen von Objekten.",
kap:[
{h:"Die Idee: Unterklasse erbt",
p:"Mit <code>extends</code> erbt eine Klasse alle Attribute und Methoden einer anderen. Die Unterklasse ist eine <b>Spezialisierung</b>, die Oberklasse die <b>Generalisierung</b>. Vorteil: Code muss nicht doppelt geschrieben werden (code reuse). In Java gibt es genau <b>eine</b> Oberklasse.",
code:R`class Person {
  private String name;
  public Person(String name) { this.name = name; }
  public String getName() { return name; }
}

class Student extends Person {     // Student IST EINE Person
  private int matNr;               // nur das Neue wird deklariert
  public Student(String name, int matNr) {
    super(name);
    this.matNr = matNr;
  }
}`,
merke:"„Ist-ein“-Test: Ein Student ist eine Person → Student extends Person. Geerbte Attribute werden <b>nicht</b> noch einmal deklariert.",
falle:["„Unterklasse = Generalisierung“ ankreuzen – falsch, es ist Spezialisierung","<code>class C extends A, B</code> → geht in Java nicht"],
frage:["Muss Student das Attribut name noch einmal deklarieren?","Nein, es ist geerbt (auch wenn es private ist und Student nicht direkt darauf zugreifen darf)."]},
{h:"Konstruktor mit super(...)",
p:"Der Konstruktor der Unterklasse ruft mit <code>super(...)</code> den Konstruktor der Oberklasse auf – als <b>erste Anweisung</b>. Er übergibt die Werte, die die Oberklasse braucht. Danach werden die eigenen Attribute gesetzt.",
code:R`public LectureRoom(String name, int c, boolean p) {
  super(name, c);      // Room kümmert sich um name und seats
  projector = p;       // das eigene Attribut
}`,
merke:"Erst super für das Geerbte, dann this für das Eigene. <code>this.x = x</code> unterscheidet Attribut und gleichnamigen Parameter.",
falle:["super(...) vergessen, wenn die Oberklasse keinen parameterlosen Konstruktor hat → Compilerfehler","Geerbte private Attribute direkt setzen wollen (<code>this.name = name</code> in der Unterklasse)"],
frage:["Lücke: <code>public Student(String n, int a, int m) { ___(n, a); this.matNr = m; }</code>","super"]},
{h:"private bleibt privat",
p:"Private Attribute der Oberklasse werden zwar geerbt, aber die Unterklasse darf <b>nicht direkt</b> darauf zugreifen. Sie benutzt die öffentlichen Methoden (Getter) der Oberklasse.",
code:R`class LectureRoom extends Room {
  public int reducedSeats() {
    return getSeats() * 25 / 100;   // ✔ über den Getter
    // return seats * 25 / 100;     // ✘ seats ist private in Room
  }
}`,
merke:"Privat bleibt privat – auch für die eigenen Kinder. Draußen und in Unterklassen: Getter benutzen.",
falle:["seats bzw. name direkt in der Unterklasse benutzen → Compilerfehler","<code>getSeats() / 100 * 25</code> → rundet bei ganzen Zahlen zu früh ab (erst multiplizieren, dann dividieren)"],
frage:["Was liefert <code>getSeats() * 25 / 100</code> bei 121 Plätzen?","30 (3025 / 100 = 30, ganzzahlig)."]},
{h:"Überschreiben und super.methode()",
p:"Definiert die Unterklasse eine Methode mit <b>gleichem Namen und gleichen Parametern</b>, überschreibt sie die geerbte. Mit <code>super.methode()</code> kann sie die Version der Oberklasse trotzdem benutzen. <code>println(obj)</code> ruft automatisch <code>toString()</code> auf.",
code:R`// in Room:
public String toString() { return name + "/" + seats; }

// in LectureRoom:
public String toString() {
  String s = projector ? "+B" : "-B";
  return super.toString() + "/" + s;    // "T01/120" + "/+B"
}

IO.println(new LectureRoom("T01", 120, true));   // T01/120/+B`,
merke:"super.toString() = „was die Oberklasse sagen würde“, dann etwas anhängen.",
falle:["Vergessen, dass println die toString des <b>tatsächlichen Objekts</b> benutzt"],
frage:["Was gibt <code>IO.println(new LectureRoom(\"HS\", 50, false))</code> aus?","HS/50/-B"]},
{h:"Dynamisches Binden: Variable vs. Objekt",
p:"Eine Variable vom Typ der Oberklasse darf auf ein Objekt der Unterklasse zeigen. Dann gilt die wichtigste Regel der Vererbung:",
code:R`Person p = new Student("Ben", 1234);   // ✔ ein Student ist eine Person

p.getName();     // ✔ Person hat getName
p.getMatNr();    // ✘ Compilerfehler: Person kennt getMatNr nicht
((Student) p).getMatNr();   // ✔ mit Cast

IO.println(p);   // ruft die toString von Student auf (falls überschrieben)

Student s = new Person("Ana");          // ✘ eine Person ist nicht immer Student`,
merke:"Die <b>Variable</b> bestimmt, WAS man aufrufen darf (Compiler). Das <b>Objekt</b> bestimmt, WELCHE Version läuft (zur Laufzeit).",
falle:["Methoden der Unterklasse über eine Oberklassen-Variable aufrufen","Unterklassen-Variable = Oberklassen-Objekt (umgekehrte Richtung)"],
frage:["<code>A x = new B();</code> – B überschreibt f(). g() ist nur in A und ruft f() auf. Welches f läuft bei <code>x.g()</code>?","Das f von B – entscheidend ist das Objekt."]},
{h:"Listen von Objekten (RoomList & Co.)",
p:"Ein Array vom Typ der Oberklasse kann Objekte aller Unterklassen aufnehmen. Leere Plätze sind <b>null</b>. Typische Methoden: add, delete, suchen.",
code:R`private Room[] list;           // kann Room und LectureRoom enthalten

public Room delete(int pos) {
  if (pos < 0 || pos >= list.length)   // 1. Position prüfen
    return null;
  Room r = list[pos];                  // 2. merken
  list[pos] = null;                    // 3. löschen
  return r;                            // 4. Gemerktes zurückgeben
}

public boolean add(Room r) {
  for (int i = 0; i < list.length; i++)
    if (list[i] == null) { list[i] = r; return true; }   // erster freier Platz
  return false;                                         // kein Platz
}`,
merke:"Erst prüfen, dann zugreifen. Bei Suche über die Liste: <code>list[i] != null</code> prüfen, bevor man Methoden aufruft.",
falle:["Erst <code>list[pos]</code> lesen und dann die Position prüfen → Laufzeitfehler bei ungültigem pos","In add das return true vergessen → r landet in allen freien Plätzen","<code>list[i].getSeats()</code> ohne null-Prüfung → NullPointerException"],
frage:["Warum steht in delete das Merken (Room r = list[pos]) vor list[pos] = null?","Sonst wäre das Objekt weg und man könnte es nicht mehr zurückgeben."]}],
check:["Ich weiß, was extends bedeutet und dass es nur eine Oberklasse gibt.","Ich kann einen Konstruktor mit super(...) schreiben.","Ich weiß, dass private Attribute nur über Getter erreichbar sind.","Ich rechne ganzzahlig: erst multiplizieren, dann dividieren.","Ich kann toString mit super.toString() überschreiben.","Ich kenne die Regel: Variable = was darf ich aufrufen, Objekt = welche Version läuft.","Ich weiß, welche Zuweisungen zwischen Ober- und Unterklasse erlaubt sind.","Ich kann delete und add für eine Liste mit null-Plätzen schreiben."]}
};
window.LTLERN=L;
var CSS='.lnintro{background:var(--accent-bg);border:1px solid var(--accent);border-radius:14px;padding:1rem 1.15rem;margin-bottom:1rem}.lnintro ol{margin:.4rem 0 0 1.2rem;line-height:1.7}'+
'.lntoc{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 1.2rem}.lntoc a{font-size:13px;padding:4px 10px;border-radius:999px;background:var(--soft);text-decoration:none;color:var(--ink)}'+
'.lnsec{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:1.1rem 1.2rem;margin-bottom:14px;scroll-margin-top:12px}.lnsec h2{font-size:19px;font-weight:600;margin:0 0 .5rem;display:flex;gap:10px;align-items:baseline}.lnsec h2 .n{color:var(--accent);font-size:15px}'+
'.lnsec p,.lnsec li{font-size:15px;line-height:1.65}.lnsec ul.l{margin:.3rem 0 .7rem 1.2rem}.lnsec pre.code{margin:.6rem 0}'+
'.lnmerke{background:var(--ok-bg);border-left:4px solid var(--ok);border-radius:10px;padding:.6rem .9rem;margin:.6rem 0;font-size:15px}.lnmerke b.t{color:var(--ok)}'+
'.lnfalle{background:var(--bad-bg);border-left:4px solid var(--bad);border-radius:10px;padding:.6rem .9rem;margin:.6rem 0;font-size:14.5px}.lnfalle b.t{color:var(--bad)}.lnfalle ul{margin:.25rem 0 0 1.1rem}'+
'.lnfrage{border:1px dashed var(--accent);border-radius:10px;padding:.55rem .9rem;margin-top:.6rem;font-size:14.5px}.lnfrage summary{cursor:pointer;font-weight:500}.lnfrage summary b{color:var(--accent)}.lnfrage div{margin-top:.4rem;color:var(--ok);font-weight:500}'+
'table.lntab{border-collapse:collapse;width:100%;font-size:14px;margin:.5rem 0;display:block;overflow-x:auto}table.lntab th,table.lntab td{border:1px solid var(--line);padding:5px 9px;text-align:left;vertical-align:top}table.lntab th{background:var(--soft)}'+
'.lncheck label{display:flex;gap:10px;align-items:flex-start;padding:.45rem 0;font-size:15px;border-bottom:1px solid var(--line)}.lncheck input{margin-top:.3rem}';
var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
window.ltLern=function(k){
  setAccent("java");
  var T=L[k]; if(!T){location.hash="#/java/livetest/vorbereitung";return}
  var h=crumbs([[FACH.java.name,"#/java"],["Wochentests","#/java/livetest"],["Wochentest 6–8 vorbereiten","#/java/livetest/vorbereitung"],["Lernen: Wochentest "+(+k)]]);
  h+='<div class="th"><span class="tag">Wochentest '+(+k)+' · Lernen</span><h1>'+esc(T.titel)+'</h1></div><p class="lead">'+esc(T.kurz)+'</p>';
  h+='<div class="lnintro"><b>So gehst du vor</b><ol><li>Jeden Abschnitt lesen und den Code genau anschauen.</li><li>Den grünen <b>Merksatz</b> laut sagen oder abschreiben.</li><li>Die roten <b>Fallen</b> merken – genau dort gibt es im Test Punktabzug.</li><li>Die <b>Selbsttest-Frage</b> zuerst selbst beantworten, dann aufklappen.</li><li>Unten die Checkliste abhaken und den <b>Übungstest</b> machen (mehrmals!).</li></ol></div>';
  h+='<div class="lntoc">'+T.kap.map(function(c,i){return '<a href="javascript:void 0" data-go="ln'+i+'">'+(i+1)+'. '+esc(c.h)+'</a>'}).join("")+'<a href="javascript:void 0" data-go="lncheck">✓ Checkliste</a></div>';
  T.kap.forEach(function(c,i){
    h+='<section class="lnsec" id="ln'+i+'"><h2><span class="n">'+(i+1)+'</span>'+esc(c.h)+'</h2><p>'+c.p+'</p>';
    if(c.liste) h+='<ul class="l">'+c.liste.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>';
    if(c.tabelle) h+='<table class="lntab">'+c.tabelle.map(function(r,j){return '<tr>'+r.map(function(x){return j?'<td>'+esc(x)+'</td>':'<th>'+esc(x)+'</th>'}).join("")+'</tr>'}).join("")+'</table>';
    if(c.code) h+='<pre class="code">'+c.code.split("\n").map(hlJava).join("\n")+'</pre>';
    h+='<div class="lnmerke"><b class="t">Merke:</b> '+c.merke+'</div>';
    if(c.falle) h+='<div class="lnfalle"><b class="t">Fallen im Test:</b><ul>'+c.falle.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul></div>';
    if(c.frage) h+='<details class="lnfrage"><summary><b>Selbsttest:</b> '+c.frage[0]+'</summary><div>'+c.frage[1]+'</div></details>';
    h+='</section>';
  });
  var ck=store("lern_"+k)||{};
  h+='<section class="lnsec lncheck" id="lncheck"><h2><span class="n">✓</span>Checkliste: Kann ich das?</h2>'+T.check.map(function(x,i){return '<label><input type="checkbox" data-ck="'+i+'"'+(ck[i]?' checked':'')+'><span>'+esc(x)+'</span></label>'}).join("")+
     '<p class="sm mut" style="margin-top:.6rem">Wird gespeichert. Was du nicht abhaken kannst: den Abschnitt oben nochmal lesen.</p><div class="row" style="margin-top:.8rem"><button class="btn pr" id="lnstart">Übungstest '+(+k)+' starten (5 Fragen)</button><a class="btn" href="#/java/livetest/loesungen/'+k+'">③ Lösungen Schritt für Schritt</a><a class="btn" href="#/java/livetest/vorbereitung">Alle Fragen zu Test '+(+k)+'</a></div></section>';
  var nx=k==="06"?"07":k==="07"?"08":null;
  if(nx) h+='<div class="pn"><a class="nx" href="#/java/livetest/lernen/'+nx+'"><small>weiter lernen →</small>Test '+(+nx)+': '+esc(L[nx].titel)+'</a></div>';
  app.innerHTML=h;
  app.querySelectorAll("[data-go]").forEach(function(a){a.onclick=function(){var e=document.getElementById(a.dataset.go);if(e)e.scrollIntoView({behavior:"smooth"})}});
  app.querySelectorAll("[data-ck]").forEach(function(c){c.onchange=function(){var m=store("lern_"+k)||{};m[c.dataset.ck]=c.checked?1:0;store("lern_"+k,m)}});
  var b=document.getElementById("lnstart"); if(b) b.onclick=function(){if(window.ltVbStart) ltVbStart(k)};
};
})();
