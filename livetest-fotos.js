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
})();
