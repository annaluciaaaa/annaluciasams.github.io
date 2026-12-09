/* Schritt-für-Schritt-Lösungen zu allen Fragen der Wochentests 6, 7, 8 (vb06–08 + alte Tests mt06–08).
   LTSTEPS[id] = {idee, s:[Schritt | {p, code} | {p, tab:[[Kopf…],[Zeile…]…]}], merke}
   Wird unter jeder Lösung angezeigt (feedback) und auf #/java/livetest/loesungen/06|07|08. Nach lernen-tests.js laden. */
(function(){
if(!window.LTF) return;
var R=String.raw;
var S={

/* ===================== Test 6: Arrays & Methoden ===================== */
mt06_removelast:{idee:"Ein Array kann man nicht kürzer machen. Also: neues, um 1 kürzeres Array anlegen und alles außer dem letzten Element hineinkopieren.",s:[
"Rückgabetyp: Die Methode liefert ein Array von ints → `int[]` vor den Methodennamen.",
"Neues Array: `int[] r = new int[arr.length - 1];`. Es ist um 1 kürzer, weil das letzte Element wegfällt.",
"Die Schleife beginnt bei `0`, also beim ersten Element. Das soll ja bleiben.",
{p:"Grenze: Das letzte Element hat Index `arr.length - 1` und soll **nicht** kopiert werden. Also `i < arr.length - 1` (das ist dasselbe wie `i < r.length`). Beispiel {5, 6, 7}:",tab:[["i","r[i] = arr[i]"],["0","r[0] = 5"],["1","r[1] = 6"],["2","Stopp, weil 2 < 2 falsch ist"]]},
"Kopieren: `r[i] = arr[i]`. Der Index ist in beiden Arrays gleich, weil vorne nichts wegfällt.",
"Am Ende das **neue** Array zurückgeben: `return r;`."],
merke:"Neues Array zurückgeben = ① `new int[Länge]` ② Schleife kopiert ③ `return r`. Die Länge zuerst überlegen: +1 oder −1?"},

mt06_setzero:{idee:"An eine Methode wird immer eine Kopie übergeben. Bei einem Array ist das aber eine Kopie des Zeigers, beide Zeiger zeigen also auf dasselbe Array.",s:[
"Aufruf `setZero(c, d)`: `a` bekommt eine Kopie des Zeigers `c` und zeigt jetzt auf **dasselbe** Array {2, 3}. `b` bekommt eine Kopie des Werts 4.",
"`a[0] = 0;` ändert das Array, auf das auch `c` zeigt. Danach ist c = {0, 3}.",
"`b = 0;` ändert nur die lokale Kopie. `d` draußen bleibt 4.",
"Ausgabe: `c[0]` → **0**, `d` → **4**."],
merke:"`a[i] = …` in der Methode wirkt draußen. `x = …` (int-Parameter) wirkt nur drinnen."},

mt06_rest:{idee:"Nicht im Kopf rechnen: Tabelle mit einer Zeile pro Durchlauf. f wird im **nächsten** Durchlauf weiterverwendet.",s:[
"Start: e = {3, 5, 3, 2}, f = 0.",
{p:"Pro Durchlauf drei Schritte: ① e[i] + f ② f = Rest bei Division durch 2 ③ e[i] − f",tab:[["i","① e[i] = e[i] + f","② f = e[i] % 2","③ e[i] = e[i] − f"],["0","3 + 0 = 3","3 % 2 = 1","3 − 1 = 2"],["1","5 + 1 = 6","6 % 2 = 0","6 − 0 = 6"],["2","3 + 0 = 3","1","3 − 1 = 2"],["3","2 + 1 = 3","1","3 − 1 = 2"]]},
"Ergebnis: e = {2, 6, 2, 2}, und f hat am Ende den Wert aus dem letzten Durchlauf: **1**."],
merke:"Variablen außerhalb der Schleife (hier f) tragen ihren Wert in den nächsten Durchlauf mit, wie ein Übertrag."},

vb06_append:{idee:"Das Array soll um 1 wachsen. Länge ist fix, also: neues Array mit Länge + 1, alles kopieren, x in den letzten Platz.",s:[
"`new int[arr.length + 1]`, weil ein zusätzlicher Platz für x gebraucht wird.",
"Die Schleife kopiert **alle** alten Elemente: `i < arr.length`. Hier wird `arr.length` genommen, nicht `r.length`, sonst würde man auf `arr[arr.length]` zugreifen, und das gibt einen Fehler.",
"`r[i] = arr[i]`: gleicher Index, weil vorne nichts verschoben wird.",
{p:"Der letzte Platz von r hat den Index `r.length - 1`, und das ist `arr.length`. Beispiel arr = {1, 2}, x = 9:",tab:[["Index","0","1","2"],["r","1","2","9 ← r[arr.length]"]]},
"`return r;`. Bei arr = {} ist die Schleife sofort fertig, und r = {5} stimmt trotzdem."],
merke:"Der neue letzte Index ist die alte Länge: `r[arr.length] = x`."},

vb06_removefirst:{idee:"Wie removeLast, nur fällt vorne etwas weg. Darum rutscht jedes Element einen Platz nach vorne: Index i wird zu Index i − 1.",s:[
"Rückgabetyp `int[]`, neues Array `int[] r = new int[arr.length - 1];`.",
"Die Schleife beginnt bei `1`, weil das Element mit Index 0 wegfallen soll.",
"Sie läuft bis `i < arr.length`, denn das letzte Element soll mit.",
{p:"Ziel-Index: Ab arr[1] kommt jedes Element einen Platz weiter vorne hin, also `r[i - 1] = arr[i]`. Beispiel {1, 2, 3, 4}:",tab:[["i","r[i − 1] = arr[i]"],["1","r[0] = 2"],["2","r[1] = 3"],["3","r[2] = 4"]]},
"`return r;` liefert {2, 3, 4}. Bei {7} läuft die Schleife gar nicht, und r = {} ist richtig."],
merke:"Wenn die Indizes nicht gleich sind, frag dich: wohin wandert arr[i]? Hier einen Platz nach vorne, also i − 1."},

vb06_rotate:{idee:"Alles rückt einen Platz nach links, und das erste Element kommt hinten wieder rein. Das erste Element wird beim Verschieben überschrieben, darum vorher sichern.",s:[
"`int h = arr[0];` merkt sich das erste Element. Ohne diese Zeile wäre es nach dem ersten Durchlauf weg.",
"Verschieben: `arr[i] = arr[i + 1]`. Jeder Platz übernimmt den Wert seines rechten Nachbarn.",
"Grenze: `i < arr.length - 1`. Es wird `arr[i + 1]` gelesen. Bei i = arr.length − 1 wäre das `arr[arr.length]`, und das gibt einen Fehler.",
{p:"Beispiel {1, 2, 3, 4}, h = 1:",tab:[["Schritt","Array"],["i = 0","{2, 2, 3, 4}"],["i = 1","{2, 3, 3, 4}"],["i = 2","{2, 3, 4, 4}"],["arr[3] = h","{2, 3, 4, 1}"]]},
"Zum Schluss `arr[arr.length - 1] = h;` setzt das alte erste Element an den letzten Platz.",
"Die Methode ist `void` und gibt nichts zurück. Sie ändert das Array direkt, und das sieht der Aufrufer, weil er denselben Zeiger hat."],
merke:"Liest die Schleife `arr[i + 1]`, dann muss sie bei `length - 1` aufhören."},

vb06_callbyvalue:{idee:"Drei Regeln: a[i] = … wirkt draußen. a = new … verbiegt nur den lokalen Zeiger. x = … ändert nur die Kopie.",s:[
"Aufruf `f(p, q)`: `a` zeigt auf dasselbe Array wie `p` ({1, 2}), und `x` ist eine Kopie von q, also 3.",
"`a[1] = a[1] + x;` ergibt 2 + 3 = 5. Das passiert **im Array von p**, also ist p = {1, 5}.",
"`x = x * 2;` macht x zu 6, aber nur lokal. q bleibt 3.",
"`a = new int[] {9, 9};` lässt a ab jetzt auf ein **neues** Array zeigen. p zeigt weiter auf das alte.",
"`a[0] = 7;` ändert das neue Array und betrifft p nicht.",
"Ausgabe: p[0] = **1**, p[1] = **5**, q = **3**."],
merke:"Sobald in der Methode `a = new …` steht, ist die Verbindung zum Array des Aufrufers getrennt."},

vb06_trace:{idee:"s ist eine laufende Summe. Jedes Element wird durch den Rest (s % 5) ersetzt. Erst s erhöhen, dann e[i] überschreiben.",s:[
"Start: e = {4, 1, 6, 3}, s = 0.",
{p:"Die Reihenfolge ist wichtig: s wird mit dem **alten** e[i] erhöht, danach wird e[i] überschrieben.",tab:[["i","s = s + e[i]","e[i] = s % 5"],["0","0 + 4 = 4","4 % 5 = 4"],["1","4 + 1 = 5","5 % 5 = 0"],["2","5 + 6 = 11","11 % 5 = 1"],["3","11 + 3 = 14","14 % 5 = 4"]]},
"Ausgabe: 4, 0, 1, 4 und s = **14**.",
"`%` ist der Rest der Division: 11 % 5 = 1, denn 11 = 2 · 5 + 1."],
merke:"Bei Ausgabe-Fragen immer eine Tabelle machen: eine Spalte pro Anweisung, eine Zeile pro Durchlauf."},

vb06_countgreater:{idee:"Zählmuster: Zähler auf 0, alle Elemente anschauen, bei jedem Treffer +1, am Ende den Zähler zurückgeben.",s:[
"`int n = 0;`. Der Zähler beginnt bei 0, denn es könnte auch gar keinen Treffer geben.",
"`for (int el : arr)`: for-each reicht, weil die Elemente nur **gelesen** werden und kein Index gebraucht wird.",
"`if (el > x) n++;`. Gefragt ist „größer als“, also `>` und nicht `>=`. Beim Test {5, 5} mit x = 4 zählen beide.",
"`return n;` steht **nach** der Schleife. Stünde es in der Schleife, würde die Methode schon nach dem ersten Element aufhören.",
"Leeres Array: Die Schleife läuft nie, also kommt 0 zurück. Das stimmt."],
merke:"Zählen = Zähler 0 → Schleife → if → n++ → return nach der Schleife."},

vb06_insert:{idee:"Drei Abschnitte: vor pos unverändert kopieren, auf pos kommt x, danach alles um eins nach hinten versetzt.",s:[
"`int[] r = new int[arr.length + 1];` schafft einen Platz mehr für x.",
"Erste Schleife `i < pos`: `r[i] = arr[i]`, gleicher Index, denn vor pos ändert sich nichts.",
"`r[pos] = x;` setzt x an die gewünschte Stelle.",
{p:"Zweite Schleife ab `i = pos` bis `i < arr.length`: `r[i + 1] = arr[i]`. Jedes restliche Element rutscht einen Platz nach hinten. Beispiel {1, 2, 3}, pos 1, x 9:",tab:[["Schritt","r"],["Schleife 1 (i = 0)","{1, _, _, _}"],["r[1] = 9","{1, 9, _, _}"],["i = 1: r[2] = arr[1]","{1, 9, 2, _}"],["i = 2: r[3] = arr[2]","{1, 9, 2, 3}"]]},
"Grenzfälle prüfen: Bei pos = 0 läuft die erste Schleife gar nicht. Bei pos = arr.length läuft die zweite gar nicht. Beides stimmt.",
"`return r;`"],
merke:"Einfügen = vorher gleicher Index, danach i + 1. Entfernen = danach i − 1."},

vb06_evenonly:{idee:"Die Länge des Ergebnisses ist am Anfang unbekannt. Darum zwei Durchläufe: zuerst zählen, dann füllen.",s:[
"Durchlauf 1: Wie beim Zählmuster zählt n, wie viele Elemente gerade sind (`el % 2 == 0`).",
"`int[] r = new int[n];`. Genau so lang wie nötig, wie in der Angabe verlangt.",
"`int k = 0;` zeigt auf den **nächsten freien Platz** in r. Man kann nicht `r[i]` nehmen, weil die Indizes in arr und r nicht zusammenpassen.",
{p:"Durchlauf 2: bei jeder geraden Zahl `r[k] = el; k++;`. Beispiel {3, 4, 7, 8}:",tab:[["el","gerade?","r","k danach"],["3","nein","{_, _}","0"],["4","ja","{4, _}","1"],["7","nein","{4, _}","1"],["8","ja","{4, 8}","2"]]},
"Die geschweiften Klammern um `r[k] = el; k++;` sind nötig. Ohne sie würde nur die erste Anweisung zum if gehören.",
"`return r;`"],
merke:"Filtern in ein neues Array = zählen → anlegen → füllen mit eigenem Zähler k."},

vb06_fehlerfrei:{idee:"Prüfe jede Zeile auf drei Dinge: Ist der Index gültig (0 bis length − 1)? Darf man das überhaupt zuweisen? Passt der Typ?",s:[
"`a[a.length - 1] = 0;`: Index 2 ist der letzte gültige Index. **Geht.**",
"`a = new int[a.length + 1];`: a zeigt danach auf ein neues Array der Länge 4. Die Variable darf man neu belegen. **Geht.**",
"`int x = a[3];`: Index 3 gibt es bei Länge 3 nicht. Das wird übersetzt, aber beim Ausführen kommt eine ArrayIndexOutOfBoundsException. **Fehler.**",
"`a.length = 5;`: length ist fest (final), man kann es nicht ändern. Das ist ein Compilerfehler. **Fehler.**",
"`int[] b = a; b[0] = 1;`: b zeigt auf dasselbe Array. Ändern ist erlaubt. **Geht.**",
"`a[-1] = 2;`: Negative Indizes gibt es nicht, das ist ein Laufzeitfehler. **Fehler.**"],
merke:"Gültige Indizes: 0 bis length − 1. `length` kann man nur lesen. Eine neue Länge bekommt man nur mit einem neuen Array."},

vb06_aussagen:{idee:"Alles folgt aus einer Regel: Übergeben und zurückgegeben wird bei Arrays der Zeiger, nicht das Array selbst.",s:[
"„Methode kann Elemente verändern“: Ja. Über den kopierten Zeiger erreicht sie dasselbe Array. **Richtig.**",
"„Methode kann die Länge verändern“: Nein. Die Länge eines Arrays ist fest. Die Methode kann höchstens ein neues Array anlegen, aber der Aufrufer behält das alte. **Falsch.**",
"„int-Parameter enthält eine Kopie“: Ja, so funktioniert Call by Value. **Richtig.**",
"„return a; liefert eine Kopie“: Nein. Es wird nur der Zeiger zurückgegeben, also dasselbe Array. **Falsch.**",
"„Methode kann ein neu erzeugtes Array zurückgeben“: Ja, zum Beispiel `return new int[3];`. **Richtig.**"],
merke:"Zeiger kopieren ≠ Array kopieren."},

vb06_vergleich:{idee:"== vergleicht bei Arrays, ob zwei Zeiger auf **dasselbe** Objekt zeigen. Arrays.equals vergleicht die Inhalte.",s:[
"`int[] b = a;` legt kein neues Array an. b zeigt auf dasselbe wie a.",
"`int[] c = {1, 2, 3};` legt ein **zweites** Array mit gleichem Inhalt an.",
"`a == b`: gleicher Zeiger, also **true**.",
"`a == c`: zwei verschiedene Objekte, also **false**, obwohl der Inhalt gleich ist.",
"`Arrays.equals(a, c)`: vergleicht Element für Element, also **true**.",
"Die Klammern um `(a == b)` sind nötig. Ohne sie würde zuerst `+` gerechnet, also String + Array."],
merke:"Bei Arrays und Strings sagt == nur, ob es dasselbe Objekt ist. Für Inhalte: Arrays.equals bzw. equals."},

vb06_rueckgabe:{idee:"dbl legt ein neues Array an. x und y sind danach zwei getrennte Arrays.",s:[
"`dbl(x)`: r = new int[3] und dann r[i] = a[i] · 2, also r = {2, 4, 6}. Zurück kommt der Zeiger auf r.",
"`int[] y = dbl(x);`: y zeigt auf {2, 4, 6}. x ist unverändert {1, 2, 3}, denn dbl schreibt nur in r.",
"`y[0] = 100;`: y = {100, 4, 6}. Das betrifft x nicht, weil es ein anderes Array ist.",
"`x[0] + y[1]` = 1 + 4 = **5**."],
merke:"Steht in der Methode `new int[...]`, entsteht ein eigenes Array. Änderungen daran betreffen das Original nicht."},

vb06_rueckliteral:{idee:"Die Kurzform {…} gibt es nur direkt bei der Deklaration einer Array-Variablen.",s:[
"`int[] a = {1, 2};` ist erlaubt, weil es eine Deklaration ist.",
"`return {1, 2};` ist keine Deklaration. Der Compiler weiß nicht, welchen Typ das Array haben soll. Darum **Compilerfehler**.",
"Richtig wäre: `return new int[] {1, 2};`. Mit `new int[]` ist der Typ klar.",
"Antwort: **False**."],
merke:"{…} allein geht nur bei `Typ[] name = {…};`. Sonst immer `new int[] {…}`."},

vb06_param:{idee:"Wo ein Array erwartet wird, darf jeder Ausdruck stehen, der ein Array liefert, auch ein `new`.",s:[
"`f` erwartet ein `int[]`.",
"`new int[3]` erzeugt ein int-Array (Länge 3, alles 0). Das ist genau der passende Typ.",
"In f wird `a[0] = 1` gesetzt. Index 0 existiert, also gibt es keinen Fehler.",
"Antwort: **True**. Man kann das Array danach nur nicht mehr benutzen, weil keine Variable darauf zeigt. Verboten ist das aber nicht."],
merke:"Ein aktueller Parameter muss nur den richtigen Typ haben. Eine Variable muss es nicht sein."},

/* ===================== Test 7: 2D-Arrays & Klassen ===================== */
mt07_transform:{idee:"Nicht jede Zelle einzeln rechnen, sondern die zwei Bedingungen verstehen: i == j ist die Hauptdiagonale, i + j == 3 die Nebendiagonale.",s:[
"`i == j` gilt für die Plätze [0][0], [1][1], [2][2], [3][3], also die Hauptdiagonale von oben links nach unten rechts.",
"Dort ist `m[j][i]` **derselbe Platz** wie `m[i][j]`, denn i und j sind ja gleich. Darum ergibt `x − x` immer **0**.",
"`i + j == m.length - 1`, also i + j == 3, gilt für [0][3], [1][2], [2][1], [3][0]. Das ist die Nebendiagonale von oben rechts nach unten links. Dort wird auf 0 gesetzt.",
"`m[j][i] = 0` trifft den gespiegelten Platz, und der liegt ebenfalls auf der Nebendiagonale (0 + 3 = 3 + 0). Es entsteht also nichts Neues.",
"Bei 4 × 4 überschneiden sich die beiden Diagonalen nicht, weil i + j = 3 ungerade ist und i == j darum unmöglich.",
{p:"Alle anderen Zellen bleiben, wie sie sind:",tab:[["","0","1","2","3"],["Zeile 0","**0**","-3","1","**0**"],["Zeile 1","2","**0**","**0**","-5"],["Zeile 2","0","**0**","**0**","3"],["Zeile 3","**0**","4","7","**0**"]]}],
merke:"i == j: Hauptdiagonale. i + j == n − 1: Nebendiagonale. Erst die Bedingungen deuten, dann ausfüllen."},

mt07_checkcourses:{idee:"Für **jede** LV von stud1 in stud2 suchen. Sobald eine fehlt, ist die Antwort false. Erst wenn alle gefunden wurden, true.",s:[
"Äußere Schleife: `for (String c1 : stud1.courses)` nimmt jede LV von stud1 der Reihe nach.",
"`int i = 0;` steht **vor** der inneren for-Schleife. Nur dann existiert i auch noch nach der Schleife, und man kann prüfen, wie weit die Suche gekommen ist.",
"Innere Schleife: `if (c1.equals(c2s[i])) break;`. Bei einem Treffer wird die Suche abgebrochen, und i zeigt auf den Fund.",
"`if (i == c2s.length) return false;`: Ist i am Ende angekommen, gab es kein break und damit keinen Treffer. Dann sofort false.",
"`return true;` steht **nach** der äußeren Schleife. Hier kommt man nur an, wenn jede LV gefunden wurde.",
"Strings werden mit `equals` verglichen, nicht mit `==`. `==` prüft nur, ob es dasselbe String-Objekt ist."],
merke:"„Alle erfüllen …“ heißt: beim ersten Gegenbeispiel `return false`, und `return true` erst ganz am Ende."},

mt07_fehler:{idee:"Bei jedem Stück drei Fragen: Passt der Typ? Ist es ein Array oder ein Objekt? Ändert die Schleife wirklich das Array?",s:[
"Stück 1: `String student = new StudentGrades();`. Ein StudentGrades-Objekt passt nicht in eine String-Variable. **Compilerfehler.**",
"Stück 2: `s[i].grades = 1;`. s ist ein einzelnes Objekt und kein Array, also geht s[i] nicht. Richtig wäre `s.grades[i] = 1`. **Fehler.**",
"Stück 3: `return s.courses;`. Der Typ String[] passt zum Rückgabetyp. **Korrekt.**",
"Stück 4: `for (int grade : s.grades) grade = 0;`. grade ist eine Kopie des Elements, und das Array bleibt unverändert. Das kompiliert zwar, tut aber nicht, was der Kommentar sagt. **Logischer Fehler.**",
"Stück 5: `s.grades = newGrades; return s;`. Das Attribut bekommt ein neues Array, und die Typen passen. **Korrekt.**",
"Anzukreuzen sind also 1, 2 und 4."],
merke:"`objekt.array[i]`, nicht `objekt[i].array`. Und for-each kann Elemente nicht ändern."},

vb07_transpose:{idee:"Mit `j > i` wird jedes Paar oberhalb der Diagonale genau **einmal** mit seinem Spiegelbild getauscht. Aus Zeilen werden Spalten.",s:[
"`j > i` sind die Plätze rechts oberhalb der Diagonale: [0][1], [0][2], [1][2].",
"Getauscht wird mit Hilfsvariable h, damit kein Wert verloren geht: `h = m[i][j]; m[i][j] = m[j][i]; m[j][i] = h;`.",
{p:"Die drei Tausche:",tab:[["Tausch","Werte"],["[0][1] ↔ [1][0]","2 ↔ 4"],["[0][2] ↔ [2][0]","3 ↔ 7"],["[1][2] ↔ [2][1]","6 ↔ 8"]]},
"Die Diagonale (1, 5, 9) bleibt stehen. Ergebnis: [1 4 7] [2 5 8] [3 6 9]. Die erste Zeile ist jetzt die alte erste Spalte.",
"Warum nicht `j != i`? Dann würde [1][0] später mit [0][1] **zurück**getauscht, und am Ende wäre alles wie vorher."],
merke:"Spiegeln an der Diagonale: nur eine Hälfte durchlaufen (j > i), sonst wird doppelt getauscht."},

vb07_praefix:{idee:"In jeder Zeile wird jedes Element zur Summe aller Elemente bis dorthin. Der linke Nachbar ist schon die Summe bis dahin.",s:[
"Die innere Schleife beginnt bei `j = 1`, weil es links von j = 0 nichts gibt.",
"`m[i][j] = m[i][j] + m[i][j-1]`: Der linke Nachbar ist im **selben** Durchlauf schon geändert worden, also wird mit dem neuen Wert gerechnet.",
{p:"Zeile für Zeile:",tab:[["Zeile","j = 1","j = 2","danach"],["{1, 2, 3}","2 + 1 = 3","3 + 3 = 6","[1 3 6]"],["{0, -1, 4}","-1 + 0 = -1","4 + (-1) = 3","[0 -1 3]"]]},
"Die Zeilen beeinflussen sich nicht, denn es wird nur `[i]`, also die gleiche Zeile, gelesen."],
merke:"Ein Wert, der im aktuellen Durchlauf schon geändert wurde, wird gleich danach mit seinem neuen Wert benutzt."},

vb07_colsums:{idee:"Ein Ergebnis pro **Spalte**. Jedes Element m[i][j] gehört zur Spalte j, also wird es zu s[j] addiert.",s:[
"Wie viele Spalten gibt es? Die Länge einer Zeile: `m[0].length`. Darum `int[] s = new int[m[0].length];`. Das geht, weil mindestens eine Zeile da ist.",
"Ein neues int-Array ist mit 0 gefüllt. Das sind schon die passenden Startwerte für Summen.",
"Zwei Schleifen: i über die Zeilen (`m.length`), j über die Spalten der Zeile (`m[i].length`).",
"`s[j] += m[i][j];`: Das Element kommt in den Topf seiner Spalte j.",
{p:"Beispiel {{1, 2}, {3, 4}}:",tab:[["Element","s danach"],["m[0][0] = 1","{1, 0}"],["m[0][1] = 2","{1, 2}"],["m[1][0] = 3","{4, 2}"],["m[1][1] = 4","{4, 6}"]]},
"`return s;`"],
merke:"`m.length` = Anzahl Zeilen, `m[0].length` = Anzahl Spalten. Spaltensumme: Ergebnis-Index ist j."},

vb07_symm:{idee:"Symmetrisch heißt: Jedes Element ist gleich seinem Spiegelbild an der Diagonale. Ein einziges Gegenbeispiel reicht für false.",s:[
"Zwei Schleifen über alle i und j. Bei einer quadratischen Matrix ist `m.length` auch die Spaltenanzahl.",
"`if (m[i][j] != m[j][i]) return false;`: Beim ersten Unterschied ist die Antwort klar, also sofort hinaus.",
"`return true;` steht **nach beiden** Schleifen. Man darf erst true sagen, wenn alles geprüft ist.",
"Typischer Fehler: `else return true;` in der Schleife. Dann würde nur das erste Element geprüft."],
merke:"„Für alle“-Prüfung: false sofort, true erst am Ende."},

vb07_schnitt:{idee:"Alle Noten aufsummieren und durch die Anzahl teilen. Damit das Ergebnis eine Kommazahl wird, muss vor der Division nach double gecastet werden.",s:[
"`int sum = 0;`, die Summe beginnt bei 0.",
"`for (int g : s.grades)`: for-each mit Doppelpunkt über das Array-Attribut des Objekts. Gelesen wird mit `objekt.attribut`.",
"`sum += g;` addiert jede Note.",
"`(double) sum / s.grades.length`: Der Cast macht sum zu einer Kommazahl, also wird mit Komma gerechnet. Ohne Cast wäre z. B. 7 / 2 = 3 statt 3.5.",
"`length` ist bei Arrays ein Attribut, darum **ohne Klammern**. `length()` gibt es nur bei Strings."],
merke:"int / int schneidet die Kommastellen ab. Für den Durchschnitt `(double)` vor die Division."},

vb07_gradeof:{idee:"Parallele Arrays: courses[i] und grades[i] gehören zusammen. Man sucht den Index in courses und gibt die Note am selben Index zurück.",s:[
"Index-Schleife `for (int i = 0; i < s.courses.length; i++)`: for-each reicht hier nicht, weil derselbe Index i auch für grades gebraucht wird.",
"`if (s.courses[i].equals(course))`: Strings mit equals vergleichen.",
"Gefunden: `return s.grades[i];`. Die Note am **selben** Index wird sofort zurückgegeben.",
"`return -1;` steht **nach** der Schleife. Dorthin kommt man nur, wenn nichts gefunden wurde.",
"Kein `else return -1;` in der Schleife, sonst würde nur die erste LV geprüft."],
merke:"Brauche ich den Index (für ein zweites Array oder zum Schreiben)? Dann eine Index-Schleife. Sonst reicht for-each."},

vb07_failed:{idee:"Zählmuster über das Array-Attribut grades.",s:[
"`int n = 0;` ist der Zähler.",
"`for (int g : s.grades)`: Nur lesen, darum ist for-each in Ordnung.",
"`if (g == 5) n++;`. Bei ints vergleicht man mit `==`, das ist hier richtig, weil es keine Strings sind.",
"`return n;` steht nach der Schleife."],
merke:"Zahlen werden mit ==, Strings mit equals verglichen."},

vb07_fehler:{idee:"Typische Fallen: null-Zeilen, `<=` bei der Grenze, ein Attribut, das noch null ist, und for-each, das nichts ändert.",s:[
"Stück 1: `new int[3][]` legt nur das äußere Array an. Die 3 Zeilen sind noch `null`. `m[0][0]` ergibt eine NullPointerException. **Fehler.**",
"Stück 2: `{{1, 2}, {3}}` mit verschieden langen Zeilen ist erlaubt. `m[1].length` ist 1. **Korrekt.**",
"Stück 3: `i <= m.length` läuft bis i = 2, aber es gibt nur die Zeilen 0 und 1. ArrayIndexOutOfBoundsException. **Fehler.**",
"Stück 4: `new StudentGrades()` bedeutet, dass `grades` noch `null` ist, weil kein Array zugewiesen wurde. `s.grades[0]` ergibt eine NullPointerException. **Fehler.**",
"Stück 5: Zuerst wird ein Array zugewiesen, dann gelesen. Die Ausgabe ist 2. **Korrekt.**",
"Stück 6: for-each verdoppelt nur die Kopie g, das Array bleibt gleich. **Logischer Fehler.**",
"Anzukreuzen sind 1, 3, 4 und 6."],
merke:"Ein Array-Attribut oder eine Zeile ohne `new` ist null. Bei Schleifengrenzen immer `<`, nicht `<=`."},

vb07_jagged:{idee:"Erst die Zeilen anlegen (Länge i + 1), dann die Längen addieren.",s:[
"`new int[3][]`: 3 Zeilen, noch alle null.",
"Schleife: `v[i] = new int[i + 1]`. Zeile 0 hat Länge 1, Zeile 1 Länge 2, Zeile 2 Länge 3.",
"`v[2][1] = 5;`: Zeile 2 hat Länge 3, Index 1 gibt es also.",
"`for (int[] z : v)`: Jedes Element von v ist eine **Zeile**, also ein `int[]`. Darum ist der Typ `int[]`.",
"`s += z.length` ergibt 1 + 2 + 3 = 6.",
"`s + v[2][1]` = 6 + 5 = **11**. Beides sind ints, also wird gerechnet und nichts aneinandergehängt."],
merke:"Ein 2D-Array ist ein Array von Zeilen: for-each darüber liefert `int[]`."},

vb07_objarray:{idee:"Ein Array von Objekten speichert Zeiger. Zwei Plätze können auf dasselbe Objekt zeigen.",s:[
"`new P[3]`: drei Plätze, alle null, es gibt noch keine Objekte.",
"`ps[0] = new P();` erzeugt Objekt A mit x = 0.",
"`ps[1] = ps[0];`: ps[1] zeigt auf **dasselbe** Objekt A. Es wird nichts kopiert.",
"`ps[1].x = 4;` ändert Objekt A. Also ist auch `ps[0].x` jetzt 4.",
"`ps[2] = new P();` erzeugt Objekt B. Dann `ps[2].x = ps[0].x + 1` = 5.",
"`ps[0].x + ps[2].x` = 4 + 5 = **9**."],
merke:"`a = b` bei Objekten kopiert den Zeiger: Beide Namen zeigen danach auf dasselbe Objekt."},

vb07_lit2d:{idee:"Ein 2D-Array ist ein Array von Arrays, und jede Zeile ist ein eigenes Array mit eigener Länge.",s:[
"`{{1, 2}, {3}}`: Zeile 0 hat 2 Elemente, Zeile 1 hat 1 Element.",
"Das ist eine Deklaration, also ist die Kurzform mit {…} erlaubt.",
"Verschieden lange Zeilen sind erlaubt. Antwort: **True**."],
merke:"Zeilen dürfen verschieden lang sein. Darum heißt es in Schleifen `m[i].length`."},

vb07_new2d:{idee:"Beim Anlegen muss Java zumindest wissen, wie viele Zeilen es gibt.",s:[
"`new int[3][]` geht: 3 Zeilen, die Zeilen selbst werden später angelegt.",
"`new int[][3]` geht nicht: Ohne Zeilenanzahl kann das äußere Array nicht angelegt werden. **Compilerfehler.**",
"Antwort: **False**."],
merke:"Die erste Klammer (Zeilen) muss immer eine Zahl haben, die zweite darf leer sein."},

vb07_maxrow:{idee:"Maximum-Muster über Zeilensummen: Für jede Zeile die Summe bilden und merken, wenn sie größer ist als die bisher beste.",s:[
"`i < m.length`: so viele Durchläufe wie Zeilen.",
"`for (int x : m[i])`: m[i] ist die Zeile i, also ein int-Array, und man kann for-each darüber laufen lassen.",
"`if (i == 0 || sum > bestSum)`: Bei der ersten Zeile wird immer übernommen. Ohne `i == 0` würde bei lauter negativen Summen keine Zeile größer als 0 sein, und best bliebe falsch.",
"Neue beste Zeile: `best = i;` merkt sich die **Position**, `bestSum = sum;` die Summe, mit der verglichen wird.",
"Mit `>` statt `>=` gewinnt bei Gleichstand die erste Zeile."],
merke:"Maximum suchen = Startwert aus dem ersten Element (nicht 0!), dann mit > vergleichen und Wert und Position merken."},

vb07_nullsetzen:{idee:"Nur eine Zuweisung an `a[i]` (oder eine Methode wie Arrays.fill) verändert das Array.",s:[
"Variante 1: `a[i] = 0` in einer Index-Schleife. **Richtig.**",
"Variante 2: `for (int el : a) el = 0;`. el ist eine Kopie, das Array bleibt gleich. **Falsch.**",
"Variante 3: `Arrays.fill(a, 0)` setzt jedes Element auf 0. **Richtig.**",
"Variante 4: `int el = a[i]; el = 0;` ist wieder nur eine Kopie in einer lokalen Variablen. **Falsch.**"],
merke:"Schreiben ins Array geht nur mit `a[i] = …`."},

/* ===================== Test 8: Vererbung ===================== */
mt08_vererbung:{idee:"Eine Unterklasse ist eine Spezialisierung: Sie bekommt alles von der Oberklasse geschenkt und fügt Neues hinzu.",s:[
"„Code-Wiederverwendung“: Ja. Was in der Oberklasse steht, muss man nicht noch einmal schreiben. **Richtig.**",
"„Unterklasse erbt die Eigenschaften“: Ja, Attribute und Methoden. **Richtig.**",
"„Geerbte Instanzvariablen nochmals deklarieren“: Nein, genau das spart man sich. Eine erneute Deklaration würde eine zweite, eigene Variable erzeugen. **Falsch.**",
"„Unterklasse erstellen = Generalisierung“: Nein, umgekehrt. Die Unterklasse ist **spezieller** (Spezialisierung), die Oberklasse ist das Allgemeine (Generalisierung). **Falsch.**"],
merke:"Nach unten wird es spezieller (Spezialisierung), nach oben allgemeiner (Generalisierung)."},

mt08_rooms:{idee:"println ruft toString auf, und zwar die des **tatsächlichen Objekts**, egal welchen Typ die Variable hat (dynamisches Binden).",s:[
"`r1` ist ein Room-Objekt. Room.toString liefert `name + \"/\" + seats` → **Aula/500**.",
"`r2` hat den Variablentyp Room, das Objekt ist aber ein **LectureRoom**. Also läuft LectureRoom.toString.",
"Konstruktor: `super(\"T01\", 120)` setzt name und seats in Room, und projector = true.",
"In LectureRoom.toString: projector ist true, also s = \"+B\".",
"`super.toString()` ruft die Room-Version auf und liefert \"T01/120\". Dazu kommt `\"/\" + s`, also **T01/120/+B**."],
merke:"Welche Methode läuft, entscheidet das Objekt (new …). `super.toString()` holt gezielt die Version der Oberklasse."},

mt08_reduced:{idee:"seats ist private in Room. Die Unterklasse kommt nur über den Getter daran. Bei der Ganzzahl-Rechnung zuerst multiplizieren.",s:[
"Die Methode gehört in die Klasse LectureRoom: `public int reducedSeats()`.",
"`seats` direkt geht nicht, denn private gilt auch für Unterklassen. Darum `getSeats()`, das geerbt und public ist.",
{p:"25 % = · 25 / 100. Bei ints ist die Reihenfolge wichtig, Beispiel 120 Plätze:",tab:[["Rechnung","Ergebnis"],["getSeats() * 25 / 100","3000 / 100 = **30** ✓"],["getSeats() / 100 * 25","1 · 25 = 25 ✗, weil 120 / 100 schon zu 1 abgerundet wird"]]},
"`getSeats() / 4` ist auch richtig."],
merke:"Bei int-Prozenten erst `* Prozent`, dann `/ 100`. Auf private Attribute der Oberklasse nur mit Getter zugreifen."},

mt08_delete:{idee:"Erst prüfen, ob pos gültig ist, dann das Objekt merken, den Platz leeren und das gemerkte Objekt zurückgeben. Genau in dieser Reihenfolge.",s:[
"`if (pos < 0 || pos >= list.length) return null;`: Ohne diese Prüfung würde `list[pos]` bei einer ungültigen Position abstürzen. `||`, weil schon eine der beiden Bedingungen reicht.",
"`Room r = list[pos];` merkt sich das Objekt **bevor** der Platz geleert wird.",
"`list[pos] = null;` löscht es aus der Liste.",
"`return r;`: Hätte man zuerst auf null gesetzt, käme immer null zurück.",
"Steht an pos schon null, ist r = null, und es kommt automatisch null zurück. Dafür braucht man kein extra if."],
merke:"Entfernen und zurückgeben: ① prüfen ② merken ③ auf null setzen ④ zurückgeben."},

vb08_aussagen:{idee:"Vier Regeln: super(...) ruft den Oberklassen-Konstruktor. private bleibt privat. Es gibt nur eine Oberklasse. Das Objekt entscheidet, welche Methode läuft.",s:[
"`super(...)` im Konstruktor ruft den Konstruktor der Oberklasse auf. **Richtig.**",
"Direkter Zugriff auf private Variablen der Oberklasse: Nein, auch eine Unterklasse braucht Getter. **Falsch.**",
"`extends A, B`: Java erlaubt nur **eine** Oberklasse. **Falsch.**",
"`Person p = new Student(...)`: Ein Student ist eine Person, das geht. **Richtig.**",
"„println nimmt trotzdem die toString der Oberklasse“: Nein. Dynamisches Binden nimmt die überschriebene Version des Objekts. **Falsch.**",
"Methoden werden geerbt. **Richtig.**"],
merke:"Ein Student ist eine Person, aber nicht jede Person ist ein Student."},

vb08_ausgabe:{idee:"Für jede Zeile fragen: Welches Objekt steckt dahinter? Dessen toString läuft.",s:[
"`p1` ist eine Person, also Person.toString: `name + \" (\" + alter + \")\"` → **Ana (20)**.",
"`p2` hat den Variablentyp Person, das Objekt ist ein **Student**, also läuft Student.toString.",
"Student.toString: `super.toString()` ergibt \"Ben (22)\", dazu `\" #\" + matNr` → **Ben (22) #1234**.",
"`p2.getName()`: getName steht nur in Person und wird vom Student geerbt → **Ben**.",
"Achte auf Leerzeichen und Klammern genau so, wie sie im String stehen."],
merke:"Dynamisches Binden: Der Variablentyp ist egal, das Objekt (new Student) bestimmt die Version."},

vb08_konstruktor:{idee:"Eine Unterklasse braucht: extends Oberklasse, im Konstruktor zuerst super(...) für die geerbten Teile, dann die eigenen Attribute setzen.",s:[
"`class Student extends Person`: Mit extends sagt man, von wem geerbt wird.",
"`super(name, alter);`: name und alter sind private in Person. Nur der Person-Konstruktor darf sie setzen, darum ruft man ihn mit super auf. Das muss die **erste** Anweisung sein.",
"Die Argumente sind die Parameter des Student-Konstruktors in der Reihenfolge, die Person erwartet: (String name, int alter).",
"`this.matNr = matNr;`: Links steht das Attribut (this.), rechts der gleichnamige Parameter. Ohne this würde der Parameter sich selbst zugewiesen.",
"Getter: `return matNr;`."],
merke:"Konstruktor der Unterklasse = ① `super(geerbte Werte)` ② `this.eigenes = eigenes`."},

vb08_verzinsen:{idee:"stand ist private in Konto, also kein direkter Zugriff. Die Unterklasse benutzt die geerbten public-Methoden getStand() und einzahlen().",s:[
"Zinsen berechnen: `getStand() * zinssatz / 100`. Das sind Kommazahlen (double), darum gibt es kein Rundungsproblem.",
"Einzahlen: `einzahlen(zinsen)`. Die geerbte Methode erhöht stand in Konto.",
"`stand = stand + …` würde nicht kompilieren, weil stand private ist.",
"Zusammen in einer Zeile: `einzahlen(getStand() * zinssatz / 100);`.",
"Geerbte Methoden ruft man in der Unterklasse einfach mit ihrem Namen auf, wie eigene."],
merke:"Private Oberklassen-Attribute liest man mit dem Getter und ändert man mit den vorhandenen Methoden."},

vb08_add:{idee:"Den ersten freien Platz (null) suchen, p dort eintragen und **sofort** aufhören.",s:[
"Index-Schleife über `list`, weil an eine Position geschrieben wird. for-each kann nicht schreiben.",
"`if (list[i] == null)`: Ein freier Platz ist null. Hier ist `==` richtig, denn man prüft, ob gar kein Objekt da ist.",
"`list[i] = p; return true;`: Das return ist wichtig. Ohne return würde die Schleife weiterlaufen und p in **jeden** freien Platz schreiben.",
"Darum gehören die geschweiften Klammern um beide Anweisungen.",
"`return false;` steht nach der Schleife. Dorthin kommt man nur, wenn kein Platz frei war."],
merke:"„Erste freie Stelle“ = beim ersten Treffer eintragen und mit `return` hinaus."},

vb08_oldest:{idee:"Maximum-Muster mit Objekten: best beginnt bei null, leere Plätze werden übersprungen, und das Alter kommt aus dem Getter.",s:[
"`Person best = null;`: Noch keine Person gefunden. Ist die Liste leer, bleibt es null, und genau das soll zurückkommen.",
"`for (Person p : list)`: Nur lesen, darum ist for-each in Ordnung.",
"`p != null &&`: Leere Plätze überspringen. Wichtig: `&&` prüft von links nach rechts, und ist p null, wird der Rest gar nicht mehr ausgewertet. So gibt es keine NullPointerException bei `p.getAlter()`.",
"`(best == null || p.getAlter() > best.getAlter())`: Die erste gefundene Person wird immer übernommen, danach nur, wenn sie älter ist.",
"`getAlter()` statt `alter`, weil alter private in Person ist.",
"`return best;` steht nach der Schleife."],
merke:"Bei Arrays von Objekten immer zuerst `!= null` prüfen und dann erst Methoden aufrufen."},

vb08_privat:{idee:"private heißt: nur innerhalb der eigenen Klasse sichtbar. Unterklassen sind andere Klassen.",s:[
"In Student steht `\"Hallo \" + name`.",
"name ist in Person `private`. Student erbt das Attribut zwar (jedes Student-Objekt hat einen Namen), darf es aber nicht direkt verwenden.",
"Das ist ein Compilerfehler, also **False**.",
"Richtig wäre: `\"Hallo \" + getName()`."],
merke:"private-Attribute der Oberklasse: vorhanden, aber unsichtbar. Darum gibt es Getter."},

vb08_statisch:{idee:"Der Compiler kennt nur den **Typ der Variablen**. Welches Objekt wirklich drinsteckt, weiß erst die Laufzeit.",s:[
"`Person p = new Student(...)`: Das ist erlaubt, ein Student ist eine Person.",
"`p.getMatNr()`: Der Compiler schaut in die Klasse Person, und dort gibt es kein getMatNr.",
"Dass das Objekt eigentlich ein Student ist, spielt für den Compiler keine Rolle. Das ist ein **Compilerfehler**, also **False**.",
"Mit Cast würde es gehen: `((Student) p).getMatNr()`."],
merke:"Die Variable bestimmt, WAS man aufrufen darf (Compiler). Das Objekt bestimmt, WELCHE Version läuft (Laufzeit)."},

vb08_upcast:{idee:"Nach oben (Unterklasse in eine Oberklassen-Variable) geht immer. Methoden der Oberklasse sind aufrufbar.",s:[
"`Person p = new Student(...)`: Ein Student ist eine Person, das geht.",
"`p.getAlter()`: getAlter steht in Person, und p hat den Typ Person. Der Compiler ist zufrieden.",
"Antwort: **True**. Die Ausgabe wäre 22."],
merke:"Oberklassen-Variable = Unterklassen-Objekt ✓."},

vb08_downcast:{idee:"Nach unten geht es nicht automatisch: Nicht jede Person ist ein Student.",s:[
"`Student s = new Person(\"Ana\", 20);`: Das Objekt ist nur eine Person, ohne matNr.",
"Ein Student muss alles können, was ein Student kann (z. B. getMatNr). Eine bloße Person kann das nicht.",
"Darum verbietet der Compiler diese Zuweisung, also **False**."],
merke:"Unterklassen-Variable = Oberklassen-Objekt ✗."},

vb08_binden:{idee:"Auch **innerhalb** einer geerbten Methode wird die Version des tatsächlichen Objekts aufgerufen.",s:[
"`A x = new B();`: Das Objekt ist ein B.",
"`x.g()`: g gibt es nur in A. B erbt es, also läuft A.g.",
"In g steht `f() + \"!\"`. Welches f? Das des **Objekts**, also B.f, und das liefert \"B\". Ergebnis \"B!\".",
"`new A().g()`: Das Objekt ist ein A, also A.f → \"A\" → \"A!\".",
"Zusammen: **B!A!**"],
merke:"Ruft eine geerbte Methode eine überschriebene auf, gewinnt die Version der Unterklasse, wenn das Objekt eine Unterklasse ist."},

vb08_superwert:{idee:"Für jedes Objekt im Array läuft seine eigene wert-Methode. super.wert() holt dabei den Wert aus A.",s:[
"Das Array enthält drei Objekte: A, B, A. Der Typ des Arrays ist A[], aber die Objekte behalten ihre Klasse.",
{p:"Pro Element:",tab:[["Objekt","welche wert()?","Ergebnis","s"],["A","A.wert","2","2"],["B","B.wert → super.wert() · 5","2 · 5 = 10","12"],["A","A.wert","2","14"]]},
"Ausgabe: **14**."],
merke:"super.methode() ruft die Version der Oberklasse auf. Wofür es benutzt wird (hier · 5), steht in der Unterklasse."},

vb08_aufrufe:{idee:"Für jeden Aufruf: Welchen Typ hat die **Variable**? Nur Methoden dieser Klasse (und ihrer Oberklassen) sind erlaubt.",s:[
"`p.getName()`: p hat den Typ Person, und Person hat getName. **Geht.**",
"`p.getMatNr()`: Person hat kein getMatNr. **Geht nicht**, obwohl das Objekt ein Student ist.",
"`s.getName()`: s hat den Typ Student, und Student erbt getName. **Geht.**",
"`s.getMatNr()`: Student hat getMatNr. **Geht.**",
"`((Student) p).getMatNr()`: Der Cast sagt dem Compiler „behandle p als Student“. Danach ist getMatNr erlaubt. **Geht.**"],
merke:"Erlaubt ist, was die Klasse der Variablen kennt. Mehr gibt es nur mit Cast."}
};
window.LTSTEPS=S;

var esc=window.esc||function(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
function f(s){return fmt(s).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>")}
function item(x){
  if(typeof x==="string") return '<li>'+f(x)+'</li>';
  var h='<li>'+(x.p?f(x.p):'');
  if(x.code) h+='<pre class="code">'+LTF.hl(x.code)+'</pre>';
  if(x.tab) h+='<div class="stptab"><table><thead><tr>'+x.tab[0].map(function(c){return '<th>'+f(c)+'</th>'}).join("")+'</tr></thead><tbody>'+x.tab.slice(1).map(function(r){return '<tr>'+r.map(function(c){return '<td>'+f(c)+'</td>'}).join("")+'</tr>'}).join("")+'</tbody></table></div>';
  return h+'</li>';
}
window.ltSteps=function(id){
  var x=S[id]; if(!x) return "";
  return '<div class="stp"><div class="stph">Schritt für Schritt: warum der Code so ist</div>'+(window.ltDemoBtn?ltDemoBtn(id):'')+(x.idee?'<p class="stpi"><b>Idee:</b> '+f(x.idee)+'</p>':'')+'<ol>'+x.s.map(item).join("")+'</ol>'+(x.merke?'<p class="stpm"><b>Merke:</b> '+f(x.merke)+'</p>':'')+'</div>';
};

var TT={"06":"Arrays & Methoden","07":"2D-Arrays & Klassen mit Arrays","08":"Vererbung"};
window.ltLsg=function(k){
  setAccent("java");
  if(!TT[k]){location.hash="#/java/livetest/vorbereitung";return}
  var F=LTF.fragen.filter(function(q){return (q.vb===k||q.mt===k)&&S[q.id]});
  var h=crumbs([[FACH.java.name,"#/java"],["Wochentests","#/java/livetest"],["Wochentest 6–8 vorbereiten","#/java/livetest/vorbereitung"],["Lösungen Wochentest "+(+k)]]);
  h+='<div class="th"><span class="tag">Wochentest '+(+k)+' · ③ Lösungen erklärt</span><h1>'+esc(TT[k])+': alle Lösungen Schritt für Schritt</h1></div>';
  h+='<div class="lnintro"><b>So nutzt du die Seite</b><ol><li>Aufgabe lesen und <b>selbst</b> eine Antwort überlegen, am besten auf Papier.</li><li>Dann „Lösung Schritt für Schritt“ aufklappen und Schritt für Schritt vergleichen: An welchem Schritt bin ich abgebogen?</li><li>Den <b>Merksatz</b> am Ende jeder Lösung laut lesen. Genau der bringt im Test die Punkte.</li></ol><div class="row" style="margin-top:.6rem"><button class="btn" id="lsgall">Alle Lösungen aufklappen</button><a class="btn" href="#/java/livetest/lernen/'+k+'">① Lernseite</a><button class="btn pr" id="lsgtest">② Übungstest '+(+k)+'</button></div></div>';
  h+='<nav class="lsgtoc">'+F.map(function(q,i){return '<a href="javascript:void 0" data-go="lsg'+i+'">'+(i+1)+'. '+esc(q.titel)+'</a>'}).join("")+'</nav>';
  F.forEach(function(q,i){
    var g={pts:1,parts:(q.b||q.ans||q.lines||[]).map(function(){return true})};
    h+='<section class="lsgq" id="lsg'+i+'"><div class="lsgh"><span class="n">'+(i+1)+'</span><div><h2>'+esc(q.titel)+'</h2><p class="sm mut">'+LTF.typ(q.typ)+' · '+q.min+' min'+(q.mt?' · aus dem alten Test '+k:'')+'</p></div></div>'+
      '<div class="task" style="white-space:normal">'+LTF.body(q,"ls"+i).replace(/<(input|select|textarea)/g,'<$1 disabled')+'</div>'+
      '<details class="lsgd"><summary>Lösung Schritt für Schritt</summary>'+LTF.feedback(q,null,g,true)+'<p class="sm"><a href="#/java/livetest/'+q.id+'">Diese Frage selbst lösen →</a></p></details></section>';
  });
  var nx=k==="06"?"07":k==="07"?"08":null;
  if(nx) h+='<div class="pn"><a class="nx" href="#/java/livetest/loesungen/'+nx+'"><small>weiter →</small>Lösungen Test '+(+nx)+': '+esc(TT[nx])+'</a></div>';
  app.innerHTML=h;
  app.querySelectorAll("[data-go]").forEach(function(a){a.onclick=function(){var e=document.getElementById(a.dataset.go);if(e){var d=e.querySelector("details");if(d)d.open=false;e.scrollIntoView({behavior:"smooth"})}}});
  var all=document.getElementById("lsgall"); if(all) all.onclick=function(){var ds=app.querySelectorAll("details.lsgd"),open=all.dataset.o!=="1";ds.forEach(function(d){d.open=open});all.dataset.o=open?"1":"0";all.textContent=open?"Alle Lösungen zuklappen":"Alle Lösungen aufklappen"};
  var t=document.getElementById("lsgtest"); if(t) t.onclick=function(){if(window.ltVbStart) ltVbStart(k)};
};

var CSS='.stp{margin-top:.9rem;padding:.85rem 1rem;border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:12px;background:var(--card);color:var(--ink)}'+
'.stph{font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--accent);margin-bottom:.4rem}'+
'.stp ol{margin:.3rem 0 .2rem 1.25rem;padding:0;line-height:1.65}.stp li{margin:.35rem 0}.stp .stpi{margin:.2rem 0 .5rem}'+
'.stp .stpm{margin:.7rem 0 0;padding:.5rem .75rem;border-radius:9px;background:rgba(34,160,90,.12);border:1px solid rgba(34,160,90,.45)}'+
'.stptab{overflow-x:auto;margin:.45rem 0}.stptab table{border-collapse:collapse;font-size:13.5px;font-family:ui-monospace,Menlo,monospace}.stptab th,.stptab td{border:1px solid var(--line);padding:3px 9px;text-align:left;white-space:nowrap}.stptab th{background:var(--soft)}'+
'.lsgtoc{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 1.2rem}.lsgtoc a{font-size:13px;padding:3px 10px;border:1px solid var(--line);border-radius:999px;color:var(--ink);text-decoration:none;background:var(--card)}'+
'.lsgq{margin:0 0 1.6rem;scroll-margin-top:70px}.lsgh{display:flex;gap:12px;align-items:center;margin-bottom:.5rem}.lsgh h2{font-size:18px;margin:0}.lsgh p{margin:0}.lsgh .n{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--accent);color:#fff;font-weight:700;font-size:14px}'+
'.lsgd{margin-top:.5rem;border:1px solid var(--accent);border-radius:12px;padding:.2rem .9rem .6rem;background:var(--soft)}.lsgd>summary{cursor:pointer;font-weight:700;color:var(--accent);padding:.5rem 0}';
var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
})();
