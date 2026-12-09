/* Annas wöchentliche PS-Tests 2026 (keine Livetests!) nach ihren Fotos (2026-12-02) – nachgebaut mit eigenen, mit Java 25 geprüften Lösungen.
   Gruppe q.ft: "1" Ausdrücke & Variablen, "2" if & while, "3" Strings & boolean, "5" Arrays & char (Test 5, inkl. der 4 Fragen von den ersten Fotos).
   Nach livetest-vorbereitung.js laden. */
(function(){
if(!window.LTF) return;
var R=String.raw, F=LTF.fragen, ft="";
function add(o){o.ft=ft;o.id="ft"+ft+"_"+o.id;F.push(o)}
function lu(id,min,titel,text,code,b,e,ex){var o={id:id,typ:"luecke",min:min,titel:titel,text:text,code:code,b:b,e:e,main:""};for(var k in ex||{})o[k]=ex[k];add(o)}
function zu(id,min,titel,text,code,opts,ans,e,labels){add({id:id,typ:"zuordnung",min:min,titel:titel,text:text,code:code,opts:opts,ans:ans,e:e,labels:labels})}
function mf(id,min,titel,text,code,opts,richtig,e,codeOpts){add({id:id,typ:"mehrfach",min:min,titel:titel,text:text,code:code,opts:opts,richtig:richtig,e:e,codeOpts:!!codeOpts})}
function au(id,min,titel,code,soll,e){add({id:id,typ:"ausgabe",min:min,titel:titel,text:"Welche Ausgabe wird von diesem Programmfragment erzeugt?",code:code,soll:soll,e:e})}
var Z0="Ersetzen Sie dazu die $x gekennzeichneten Stellen durch die passende Auswahl.";

/* ---------- Livetest: Ausdrücke & Variablen ---------- */
ft="1";
zu("awerte",4,"Ausgabe für verschiedene a","Was gibt das folgende Programm für verschiedene Werte der Variablen a aus? Ordnen Sie die richtigen Antworten den jeweiligen Werten zu.",
R`int a;
int b = 4;
int c = -1;

IO.println(a + b / c - 2 * a);`,["-5","-3","-7","-2","-1","5","3","-6","-4"],["-5","-3","-7","-2"],
"Punkt vor Strich: b / c = 4 / -1 = -4 und 2 * a werden zuerst gerechnet. Also a - 4 - 2a = -a - 4. a = 1 → -5, a = -1 → -3, a = 3 → -7, a = -2 → -2.",["a = 1","a = -1","a = 3","a = -2"]);
mf("aussagen",3,"Aussagen über Java","Welche der folgenden Aussagen sind korrekt?","",
["Eine if-Anweisung muss immer ein else enthalten.","Eine double-Variable kann beliebig große Zahlen darstellen.","Ein Java-Compiler erkennt alle Syntaxfehler in einem Java-Programm.","In einer Zuweisung darf die Variable der linken Seite auch auf der rechten Seite vorkommen.","Eine int-Variable hat einen beschränkten Wertebereich."],[2,3,4],
"else ist optional. double hat einen großen, aber begrenzten Bereich (darüber Infinity). Syntaxfehler findet der Compiler – Laufzeit- und logische Fehler aber nicht. x = x + 1 ist erlaubt. int reicht von -2147483648 bis 2147483647.");
zu("mittelwert",4,"Mittelwert von drei Zahlen","Das folgende Programmstück berechnet den Mittelwert der 3 Werte a, b und c und gibt ihn aus. Vervollständigen Sie das Programm an den mit $x gekennzeichneten Stellen.",
R`$1 a = Integer.parseInt(IO.readln());
int b = Integer.parseInt(IO.readln());
int $2 = Integer.parseInt(IO.readln());

b = b $3 c;
a = a + $4;

IO.println("Mittelwert: " + $5 / 3.0);`,["int","a","b","c","+","-","sum","double"],["int","c","+","b","a"],
"Erst deklarieren (int a, int c). Dann wird gesammelt: b = b + c, danach a = a + b – jetzt steht die Summe in a. Geteilt durch 3.0 (double!), damit der Mittelwert nicht abgerundet wird. Eine Variable sum gibt es im Programm nicht.");
lu("intervall",4,"Liegt x im offenen Intervall?","Das folgende (unvollständige) Programmstück überprüft, ob die Zahl x im Intervall (a, b) liegt. Das Intervall ist offen, das heißt, die Zahlen a und b gehören nicht dazu. Vervollständigen Sie das Programmstück.",
R`int a = Integer.parseInt(IO.readln());
int b = Integer.parseInt(IO.readln()); // hier wird angenommen b > a
int x = Integer.parseInt(IO.readln());

if ( (x - a) * (b - x) __ 0 )
  IO.println("Das gegebene Intervall enthält " __ x);
__
  IO.println("Das Intervall enthält nicht die gegebene Zahl");`,[[">"],["+"],["else"]],
"Liegt x echt zwischen a und b, sind x - a und b - x beide positiv – das Produkt ist > 0. Für x = a oder x = b ist es 0 (gehört nicht dazu), außerhalb negativ. + hängt x an den Text, else für den anderen Fall.",
{wrap:"void main() {\n@@\n}",inps:[["2","8","5"],["2","8","2"],["2","8","9"],["-3","3","0"]]});

/* ---------- Livetest: if & while ---------- */
ft="2";
lu("produkt",4,"Ist a · b kleiner als c?","Im folgenden (unvollständigen) Programmstück soll überprüft werden, ob das Produkt zweier Zahlen a und b kleiner als eine dritte Zahl c ist. Das Ergebnis soll exakt einmal ausgegeben werden. Vervollständigen Sie das Programmstück.",
R`int a = Integer.parseInt(IO.readln());
int b = Integer.parseInt(IO.readln());
int c = Integer.parseInt(IO.readln());

__ (__ * a __ c) {
  IO.println(c + " ist kleiner als " + a + " * " + b + ".");
} __ {
  IO.println(c + " ist nicht kleiner als " + a + " * " + b + ".");
}`,[["if"],["b"],["<"],["else"]],
"if (b * a < c) prüft, ob das Produkt kleiner als c ist. „Exakt einmal“ heißt: der zweite Fall mit else, nicht mit einem zweiten if. (Die Ausgabetexte im Test sind übrigens vertauscht formuliert – entscheidend ist die Bedingung.)",
{wrap:"void main() {\n@@\n}",inps:[["2","3","10"],["4","5","20"],["-1","3","0"]]});
mf("while",2,"Aussagen zu while-Schleifen","Welche der folgenden Aussagen zu Schleifen (while) sind korrekt?","",
["Eine Schleife benötigt keine Bedingung.","\"while (a < 42) { … }\" erzeugt eine Schleife, die so lange ausgeführt wird, bis die Variable a einen Wert hat, der größer oder gleich 42 ist (a ist vom Typ int).","Der Schleifenrumpf (loop body) kann 0, 1, 2, …-mal durchlaufen werden.","Jede Wiederholung des Schleifenrumpfes wird als Methode bezeichnet.","Der Schleifenrumpf kann aus einem Anweisungsblock bestehen.","Solange die Schleifenbedingung false ist, wird der Schleifenrumpf wiederholt."],[1,2,4],
"while braucht immer eine Bedingung und wiederholt, solange sie true ist. Ist sie gleich am Anfang false, läuft der Rumpf 0-mal. Eine Wiederholung heißt Iteration (Durchlauf), nicht Methode.");
mf("if",2,"Aussagen zu if-Anweisungen","Welche der folgenden Aussagen zu if-Anweisungen sind korrekt?","",
["b <= 2*a überprüft, ob der Wert von b kleiner oder gleich dem Wert von 2*a ist (a und b vom Typ int).","a = 0; überprüft, ob der Wert von a gleich 0 ist (a vom Typ int).","Ist die Bedingung einer if-Anweisung wahr, dann wird der zugehörige Anweisungsblock ausgeführt.","Eine if-Anweisung überprüft keine Bedingung.","Mittels \"if (B) { … }\" wird der zugehörige Anweisungsblock ausgeführt, wenn die Bedingung B falsch ist.","Der else-Zweig kann auch weggelassen werden."],[0,2,5],
"a = 0; ist eine Zuweisung – verglichen wird mit a == 0. Der if-Block läuft, wenn die Bedingung true ist; else ist optional.");
zu("ungerade",4,"Ungerade Zahlen von 100 bis 200","Vervollständigen Sie das Programmstück so, dass alle ungeraden Zahlen im Bereich [100, 200] in aufsteigender Reihenfolge ausgegeben werden. "+Z0,
R`int n = 100;
$1 (n $2 200) {
  if (n % 2 != $3) {
    $4.println(n);
  }
  $5
}`,[">","while","readln","1","n = n+1;","IO","0","loop","<","n = n+2;"],["while",["<","<="],"0","IO","n = n+1;"],
"while (n < 200): 200 ist gerade, also reicht < (<= ginge auch). n % 2 != 0 heißt ungerade. Wichtig: n = n+1 – mit n = n+2 würde n von 100 aus nur gerade Werte annehmen und nichts ausgeben. Ausgegeben werden 101, 103, …, 199.");

/* ---------- Livetest: Strings & boolean ---------- */
ft="3";
mf("haslower",3,"hasLower mit countLower","Die Methode `hasLower(String str)` stellt fest, ob str mindestens einen Kleinbuchstaben enthält (dann true, sonst false). Die Methode `int countLower(String text)` gibt die Anzahl der Kleinbuchstaben in text zurück. Welche der angegebenen Methodenrümpfe ergeben eine korrekte Funktionsweise von hasLower?",
"boolean hasLower(String str) {\n  ...\n}",
["int n = countLower(str);\nif (n > 0)\n  return true;\nelse\n  return false;","return countLower(str) > 0;","return countLower(str) == 0;","char c = str.charAt(0);\nif (c == 'a' || c == 'z')\n  return true;\nelse\n  return false;"],[0,1],
"Mindestens ein Kleinbuchstabe heißt countLower(str) > 0. Variante 2 liefert den Vergleich direkt als boolean zurück – gleichwertig zu Variante 1. == 0 wäre genau das Gegenteil; Variante 4 schaut nur auf das erste Zeichen und nur auf a und z.",true);
zu("firstocc",4,"firstOccurrence","Die Methode `firstOccurrence(String s, char c)` sucht das erste Vorkommnis des Zeichens c im String s und gibt den Index zurück (erster Index ist 0). Beispiel: firstOccurrence(\"abababa\", 'b') gibt 1 zurück. Wird c nicht gefunden, wird -1 zurückgegeben. "+Z0,
R`$1 firstOccurrence(String s, char c) {
  int i = 0;

  while (i < $2) {
    if ($3 == c) {
      return $4;
    }
    $5
  }
  return -1;
}`,["boolean","s","String","i = i - 1;","s.charAt(i)","i = i + 1;","i","s.length()","int"],["int","s.length()","s.charAt(i)","i","i = i + 1;"],
"Zurückgegeben wird ein Index, also int. Durchlaufen bis s.length() (mit Klammern, String-Methode). Verglichen wird das Zeichen s.charAt(i) mit c, zurückgegeben die Position i. Danach weiterzählen: i = i + 1.");
zu("countdigits",4,"countDigits","Die Methode `countDigits(String text)` zählt die Ziffern im Parameter text und gibt die Anzahl zurück. "+Z0,
R`int countDigits(String text) {
  int count = 0; //number of counted characters
  int n = $1;
  while (n < text.length()) {
    if (text.charAt(n) $2 '0' && $3 <= '9')
      $4;
    $5;
  }
  return count;
}`,["text.length()","text.charAt(n)","1","0",">",">=","count++","n++","count"],["0",">=","text.charAt(n)","count++","n++"],
"n beginnt bei 0 (erster Index). Eine Ziffer liegt zwischen '0' und '9' – beide gehören dazu, also >= und <=. Gezählt wird mit count++, weiter geht es mit n++ (das steht außerhalb des if, sonst Endlosschleife bei Nicht-Ziffern).");
mf("boolean",3,"Welche Variablen sind true?","Geben Sie an, welche Variablen nach Durchlaufen des folgenden Programmfragments den Wert true haben:",
R`boolean a = false; boolean b = true; boolean c = true; boolean d = true;
a = a && b;
b = a || b && !c;
c = !(b || c && a);
d = d || false;`,["d","a","b","c"],[0,3],
"Der Reihe nach mit den neuen Werten rechnen, && bindet stärker als ||. a = false && true = false. b = false || (true && false) = false. c = !(false || (true && false)) = !false = true. d = true || false = true.");

/* ---------- Livetest 5: Arrays & char ---------- */
ft="5";
au("vorwaerts",4,"Array vorwärts verdoppeln",R`int[] a = new int[] {3, 0, 2};
for(int i = 0; i < a.length-1; i++)
  a[i+1] = a[i] * 2;
IO.println(a[2]-a[0]);`,"9",
"i = 0: a[1] = 3 · 2 = 6. i = 1: a[2] = 6 · 2 = 12 (der neue Wert von a[1] wird schon benutzt). 12 - 3 = 9. (In der anderen Variante läuft die Schleife rückwärts – dort kommt 10 heraus.)");
/* die 4 Fragen von den ersten Fotos (Test 5) gehören auch hierher */
["lt_g_charcast","lt_a_rueck","lt_nonunique","lt_max"].forEach(function(id){F.forEach(function(q){if(q.id===id)q.ft="5"})});

/* ---------- Wochentest 6: 2D-Arrays (Fotos 2026-12-09) ---------- */
ft="6";
add({id:"gueltig",typ:"gueltig",min:1,titel:"Gültiger Java-Code?",text:"Ist nachfolgender Programmcode gültiger Java-Code?",code:R`double[][] mx = new double[3][2];
double d = mx[1][1];
mx[0][0] = d + 5.0;`,ok:true,e:"True. new double[3][2] legt 3 Zeilen mit je 2 Spalten an, alle mit 0.0 gefüllt. mx[1][1] gibt es (Zeile 1 < 3, Spalte 1 < 2), also ist d = 0.0. Danach wird mx[0][0] = 5.0. Kein Fehler – weder beim Kompilieren noch beim Ausführen."});
mf("rotate_de",6,"rotate90 reparieren (Variante 1)","Die folgende fehlerhafte Methode gibt ein neu erzeugtes 2D-Array zurück, in welchem die Werte des übergebenen 2D-Arrays m um 90 Grad im Uhrzeigersinn gedreht wurden. Der Parameter m wird nicht verändert. Es ist anzunehmen, dass jedes innere Array die selbe Länge hat. Wählen Sie jene Zeilen aus, die die Methode korrekt machen.",
R`1: int[][] rotate90(int[][] m) {
2:   int rows = m.length;
3:   int cols = m.length;
4:   int[][] rot = new int[cols][rows];
5:   for (int r = 0; r < rows; r++) {
6:     for (int c = 0; c < cols; c++) {
7:       rot[c][rows - r] = m[r][c];
       }
     }
8:   return rot;
   }`,["4: int[][] rot = m;","3: int cols = m[0].length;","7: rot[c][rows - 1 - r] = m[r][c];","8: return m;"],[1,2],
"Zwei Fehler. Zeile 3: Die Spaltenanzahl ist die Länge einer Zeile, also m[0].length – m.length ist die Zeilenanzahl (falsch, sobald die Matrix nicht quadratisch ist). Zeile 7: Für r = 0 wäre rows - r = rows → ArrayIndexOutOfBounds. Der letzte Index ist rows - 1, deshalb rows - 1 - r: Zeile 0 von m wird zur letzten Spalte von rot. Zeile 4 (new int[cols][rows]) und 8 (return rot) stimmen schon; rot = m würde m verändern, return m gäbe das Original zurück. Beispiel: {{1,2,3},{4,5,6}} → {{4,1},{5,2},{6,3}}.",true);
mf("rotate_en",6,"rotate90 reparieren (Variante 2)","Gleiche Aufgabe, andere Fehler: Die Methode soll ein neues 2D-Array zurückgeben, in dem m um 90 Grad im Uhrzeigersinn gedreht ist; m wird nicht verändert, alle inneren Arrays sind gleich lang. Wählen Sie jene Zeilen aus, die die Methode korrekt machen.",
R`1: int[][] rotate90(int[][] m) {
2:   int rows = m.length;
3:   int cols = m[0].length;
4:   int[][] rot = new int[rows][cols];
5:   for (int r = 0; r < rows; r++) {
6:     for (int c = 0; c < cols; c++) {
7:       rot[c][rows - 1 - r] = m[r][c];
       }
     }
8:   return m;
   }`,["8: return rot;","7: rot[c][rows - r] = m[r][c];","4: int[][] rot = new int[cols][rows];","3: int cols = m.length;"],[0,2],
"Zeile 8: Zurückgegeben werden muss das neue Array rot, nicht m. Zeile 4: Beim Drehen werden aus Zeilen Spalten – rot braucht cols Zeilen und rows Spalten, also new int[cols][rows] (Zeile 7 schreibt ja rot[c][…]). Zeile 3 und 7 sind hier schon richtig; die angebotenen Alternativen (m.length, rows - r) wären genau die Fehler aus Variante 1.",true);
mf("trace",6,"Spur einer Matrix – welche Methoden leisten das Gleiche?","Die folgende Methode berechnet die Spur (Summe der Elemente der Hauptdiagonale, also der Elemente mit gleichem Zeilen- und Spaltenindex) einer quadratischen Matrix. Welche der folgenden Methoden leisten das Gleiche?",
R`int trace(int[][] m) {
  int trace = 0;
  for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m.length; j++) {
      if (i == j)
        trace += m[i][j];
    }
  }
  return trace;
}`,[R`int trace(int[][] m) {
  int trace = 0;
  for (int j = 0; j < m.length; j++)
    trace += m[j][j];
  return trace;
}`,R`int trace(int[][] m) {
  int trace = 0;
  for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m.length; j++) {
      if (i == j)
        trace += m[i][0];
    }
  }
  return trace;
}`,R`int trace(int[][] m) {
  int trace = 0;
  for (int i = 0; i < m.length; i++) {
    for (int j = i; j < m.length; j++) {
      if (i == j)
        trace = trace + m[j][i];
    }
  }
  return trace;
}`,R`int trace(int[][] m) {
  int trace = 0;
  for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m.length; j++) {
      if (i > j)
        trace += m[i][j];
    }
  }
  return trace;
}`],[0,2],
"Die Diagonale sind m[0][0], m[1][1], m[2][2] … A richtig: eine Schleife reicht, m[j][j]. B falsch: m[i][0] nimmt immer die erste Spalte (Beispiel {{1,2,3},{4,5,6},{7,8,9}}: 1+4+7 = 12 statt 15). C richtig: j startet bei i, und bei i == j ist m[j][i] = m[i][i] – Ergebnis 15. D falsch: i > j summiert die Elemente unter der Diagonale (4+7+8 = 19).",true);
mf("transform",4,"2D-Array nach transform","Wie sieht das 2D-Array nach dem Methodenaufruf transform(m) aus?",
R`void transform(int[][] m) {
  for (int i = 0; i < m.length; i++) {
    for (int j = i+1; j < m[i].length; j++)
      m[j][i] = m[i][j];
  }
}

int[][] m = new int[][]
{
  {0, 1, 2},
  {3, 4, 5},
  {6, 7, 8}
};`,["{\n  {0, 3, 6}\n  {1, 4, 7}\n  {2, 5, 8}\n}","{\n  {0, 3, 6}\n  {3, 4, 7}\n  {6, 7, 8}\n}","{\n  {0, 1, 2}\n  {1, 4, 5}\n  {2, 5, 8}\n}","// Das 2D-Array bleibt unverändert."],[2],
"Falle: Das ist kein Transponieren (A)! Es wird nur kopiert, nicht getauscht. j läuft rechts von der Diagonale (j > i), und m[j][i] (unter der Diagonale) wird mit m[i][j] (über der Diagonale) überschrieben. i = 0: m[1][0] = m[0][1] = 1, m[2][0] = m[0][2] = 2. i = 1: m[2][1] = m[1][2] = 5. i = 2: keine Runde. Die obere Hälfte bleibt, die untere wird zum Spiegelbild: {{0,1,2},{1,4,5},{2,5,8}}. Die alten Werte 3, 6, 7 sind weg. Mit Java geprüft.",true);
})();
