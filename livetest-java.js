/* Fragen im Stil der wöchentlichen PS-Tests (Wochentests – Ankreuzen/Ausfüllen; Livetests = Programmieren, die sind im Code-Trainer). Fotos von Anna, 2026-12-01:
   luecke (Lückentext mit Eingabefeldern), zuordnung ($x-Stellen per Auswahl), ausgabe (Ausgabe eintippen), gueltig (gültiger Java-Code? True/False).
   Alle Lösungen, Ausgaben und True/False-Antworten mit Java 25 geprüft. Routen: #/java/livetest, #/java/livetest/<id>, /test, /ergebnis */
(function(){
var R=String.raw, F=[];
function lu(id,min,titel,text,code,b,e,main){F.push({id:id,typ:"luecke",min:min,titel:titel,text:text,code:code,b:b,e:e,main:main||""})}
function zu(id,min,titel,text,code,opts,ans,e){F.push({id:id,typ:"zuordnung",min:min,titel:titel,text:text,code:code,opts:opts,ans:ans,e:e})}
function au(id,min,titel,code,soll,e,voll){F.push({id:id,typ:"ausgabe",min:min,titel:titel,text:voll?"Welche Ausgabe erzeugt dieses Programm?":"Welche Ausgabe wird von diesem Programmfragment erzeugt?",code:code,soll:soll,e:e,voll:!!voll})}
function gu(id,code,ok,e,voll){F.push({id:id,typ:"gueltig",min:1,titel:"Gültiger Java-Code?",text:voll?(/void main/.test(code)?"Ist das folgende Programm gültiger Java-Code (kompiliert es)?":"Ist diese Methode gültiger Java-Code?"):"Ist das folgende Programmfragment gültiger Java-Code?",code:code,ok:ok,e:e,voll:!!voll})}

/* ---------- Lückentexte ---------- */
lu("lt_max",5,"Maximum im Array","Die folgende Methode soll das Maximum aller Werte des übergebenen int-Arrays `arr` zurückgeben. Das Array enthält mindestens ein Element (`arr.length >= 1`). Ergänzen Sie die fehlenden Teile:",
R`int max(__ arr) {
  __ max = __;   //Maximum
  for (int i = 1; i < __.length; i++)
    if (__ > max)
      max = __;
  return __;
}`,[["int[]"],["int"],["arr[0]"],["arr"],["arr[i]"],["arr[i]"],["max"]],
"Das Maximum beginnt mit dem ersten Element arr[0] (nicht mit 0 – bei lauter negativen Zahlen wäre das falsch). Darum darf die Schleife bei i = 1 beginnen.",
"void main() {\n  IO.println(max(new int[]{3, 9, 2}));\n  IO.println(max(new int[]{-5, -2, -9}));\n  IO.println(max(new int[]{7}));\n}");
lu("lt_minpos",5,"Position des Minimums","Die Methode soll die Position (den Index) des kleinsten Elements von `a` zurückgeben (`a.length >= 1`). Ergänzen Sie:",
R`int minPos(__ a) {
  int pos = __;
  for (int i = __; i < a.length; i++)
    if (a[i] < __)
      pos = __;
  return pos;
}`,[["int[]"],["0"],["1","0"],["a[pos]"],["i"]],
"Gemerkt wird die Position, verglichen wird mit dem Wert an dieser Position: a[pos]. Bei Treffer wird pos = i (nicht a[i]!).",
"void main() {\n  IO.println(minPos(new int[]{4, 2, 8, 1, 5}));\n  IO.println(minPos(new int[]{3}));\n  IO.println(minPos(new int[]{-1, -7, 0}));\n}");
lu("lt_zaehle",4,"Zeichen zählen","Die Methode soll zählen, wie oft das Zeichen `c` im String `s` vorkommt. Ergänzen Sie:",
R`int zaehle(String s, char c) {
  int n = 0;
  for (int i = 0; i < s.__; i++)
    if (s.__(i) == __)
      n__;
  return n;
}`,[["length()"],["charAt"],["c"],["++","+=1"]],
"Bei Strings ist length() eine Methode (mit Klammern), bei Arrays ist length ein Attribut (ohne). charAt(i) liefert ein char, das man mit == vergleichen darf.",
"void main() {\n  IO.println(zaehle(\"Anna\", 'n'));\n  IO.println(zaehle(\"Informatik\", 'x'));\n  IO.println(zaehle(\"aaa\", 'a'));\n}");
lu("lt_schnitt",4,"Durchschnitt mit for-each","Die Methode soll den Durchschnitt der Werte als Kommazahl liefern (`a.length >= 1`). Ergänzen Sie:",
R`double schnitt(int[] a) {
  int s = __;
  for (int el __ a)
    s = s + __;
  return (__) s / a.length;
}`,[["0"],[":"],["el"],["double"]],
"for-each: for (int el : a). Ohne den Cast (double) wäre s / a.length eine ganzzahlige Division – 7 / 2 ergäbe 3 statt 3.5.",
"void main() {\n  IO.println(schnitt(new int[]{3, 4}));\n  IO.println(schnitt(new int[]{1, 2, 2}));\n  IO.println(schnitt(new int[]{5}));\n}");
lu("lt_umgekehrt",5,"Array umgekehrt kopieren","Die Methode soll ein **neues** Array mit den Elementen von `a` in umgekehrter Reihenfolge liefern. Ergänzen Sie:",
R`int[] umgekehrt(int[] a) {
  int[] r = __ int[__];
  for (int i = 0; i < a.length; i++)
    r[__] = a[i];
  return __;
}`,[["new"],["a.length"],["a.length-1-i","a.length-i-1"],["r"]],
"Das erste Element kommt an die letzte Stelle: Index a.length - 1 - i. Für i = 0 ist das a.length - 1, für das letzte i ist es 0.",
"void main() {\n  IO.println(Arrays.toString(umgekehrt(new int[]{1, 2, 3, 4})));\n  IO.println(Arrays.toString(umgekehrt(new int[]{9})));\n  IO.println(Arrays.toString(umgekehrt(new int[]{})));\n}");
lu("lt_enthaelt",3,"Kommt der Wert vor?","Die Methode soll `true` liefern, wenn `x` in `a` vorkommt, sonst `false`. Ergänzen Sie:",
R`__ enthaelt(int[] a, int x) {
  for (int el : a)
    if (el == x)
      return __;
  return __;
}`,[["boolean"],["true"],["false"]],
"Sobald der Wert gefunden ist, beendet return true die Methode. return false darf erst nach der Schleife stehen – vorher weiß man nicht, ob er noch kommt.",
"void main() {\n  IO.println(enthaelt(new int[]{4, 7, 1}, 7));\n  IO.println(enthaelt(new int[]{4, 7, 1}, 5));\n  IO.println(enthaelt(new int[]{}, 1));\n}");
lu("lt_konto",5,"Klasse Konto","Ergänzen Sie die Klasse und das Hauptprogramm so, dass `50.0` ausgegeben wird:",
R`class Konto {
  double stand;

  void einzahlen(double betrag) {
    if (betrag > 0)
      __ = stand + betrag;
  }

  __ getStand() {
    __ stand;
  }
}

void main() {
  Konto k = __ Konto();
  k.einzahlen(50);
  k.__(-5);
  IO.println(k.__());
}`,[["stand"],["double"],["return"],["new"],["einzahlen"],["getStand"]],
"Methode mit Rückgabewert: Typ statt void und return. Objekte entstehen mit new. Die -5 wird von einzahlen ignoriert, deshalb bleibt es bei 50.0.");
lu("lt_palindrom",4,"Palindrom","Die Methode soll prüfen, ob `w` vorwärts und rückwärts gleich ist (z. B. \"otto\"). Ergänzen Sie:",
R`boolean istPalindrom(String w) {
  int n = w.length();
  for (int i = 0; i < n / 2; i++)
    if (w.charAt(i) __ w.charAt(__))
      return false;
  return __;
}`,[["!="],["n-1-i","n-i-1","w.length()-1-i"],["true"]],
"Das Gegenstück zu Position i ist n - 1 - i (letzter Index ist n - 1). Ein einziger Unterschied reicht für false.",
"void main() {\n  IO.println(istPalindrom(\"otto\"));\n  IO.println(istPalindrom(\"anna\"));\n  IO.println(istPalindrom(\"java\"));\n  IO.println(istPalindrom(\"x\"));\n}");
lu("lt_zeilensummen",5,"Zeilensummen einer Matrix","Die Methode soll ein Array liefern, in dem für jede Zeile von `m` die Summe ihrer Elemente steht. Ergänzen Sie:",
R`int[] zeilenSummen(int[][] m) {
  int[] s = new int[__];
  for (int z = 0; z < m.length; z++)
    for (int sp = 0; sp < __.length; sp++)
      s[z] __ m[z][sp];
  return s;
}`,[["m.length"],["m[z]"],["+="]],
"Ein Ergebnis pro Zeile: Länge m.length. Die Zeile z hat m[z].length Elemente (Zeilen dürfen verschieden lang sein).",
"void main() {\n  IO.println(Arrays.toString(zeilenSummen(new int[][]{{1, 2}, {3, 4, 5}, {}})));\n  IO.println(Arrays.toString(zeilenSummen(new int[][]{{7}})));\n}");
lu("lt_gross",4,"Kleinbuchstabe → Großbuchstabe","Die Methode soll einen Kleinbuchstaben in den passenden Großbuchstaben umwandeln, alle anderen Zeichen unverändert zurückgeben. Ergänzen Sie:",
R`char gross(char c) {
  if (c >= 'a' && c <= __)
    return (__) (c - 'a' + __);
  return c;
}`,[["'z'"],["char"],["'A'"]],
"c - 'a' ist die Position im Alphabet (0 bis 25). + 'A' ergibt den Code des Großbuchstabens – das Ergebnis ist int, darum der Cast (char).",
"void main() {\n  IO.println(gross('b'));\n  IO.println(gross('z'));\n  IO.println(gross('Q'));\n  IO.println(gross('3'));\n}");

/* ---------- Zuordnungen ---------- */
var Z0="Ersetzen Sie dazu die $x gekennzeichneten Stellen durch die passende Auswahl.";
zu("lt_nonunique",4,"Mehrfach vorkommende Zeichen","Die Methode soll zählen, wie viele Zeichen von `w` noch ein zweites Mal (an einer anderen Stelle) im String vorkommen. \"hallo\" → 2 (die beiden l), \"abc\" → 0. "+Z0,
R`int totalNonUniqueChars(String w) {
  int cnt = 0;
  int n = w.$1;
  for (int k = 0; k < n; k++) {
    for (int l = n - 1; l $2; l--) {
      if ((k != $3) && w.charAt($4) == w.charAt(l)) {
        cnt = $5;
        break;
      }
    }
  }
  return cnt;
}`,["length()","length",">= 0","> 0","<= 0","l","k","n","cnt + 1","cnt - 1","1"],["length()",">= 0","l","k","cnt + 1"],
"String-Länge: length() mit Klammern. l läuft rückwärts bis einschließlich 0 (>= 0), sonst wird ein Doppelgänger an Position 0 übersehen. k != l verhindert, dass ein Zeichen mit sich selbst verglichen wird. break, damit jedes k höchstens einmal zählt.");
zu("lt_grossz",4,"Großbuchstaben zählen","Die Methode soll die Anzahl der Großbuchstaben A–Z in `s` liefern. "+Z0,
R`int zaehleGross(String s) {
  int cnt = 0;
  for (int i = 0; i $1 s.length(); i++) {
    char c = s.$2(i);
    if (c >= $3 && c <= 'Z')
      cnt$4;
  }
  return cnt;
}`,["<","<=","charAt","length","'A'","\"A\"","'a'","++","--"],["<","charAt","'A'","++"],
"Indizes gehen von 0 bis length() - 1, also <. Zeichen stehen in einfachen Anführungszeichen ('A'); \"A\" wäre ein String und lässt sich nicht mit >= vergleichen.");
zu("lt_umdrehen",4,"Array umdrehen (im Array selbst)","Die Methode soll die Reihenfolge der Elemente von `a` umkehren, ohne ein neues Array anzulegen. "+Z0,
R`void umdrehen(int[] a) {
  for (int i = 0; i < a.length $1; i++) {
    int h = a[i];
    a[i] = a[$2];
    a[$3] = $4;
  }
}`,["/ 2","- 1","a.length - 1 - i","a.length - i","h","a[i]","i"],["/ 2","a.length - 1 - i","a.length - 1 - i","h"],
"Nur bis zur Hälfte tauschen – sonst wird alles zweimal getauscht und steht wieder wie vorher. Getauscht wird mit der Hilfsvariablen h.");
zu("lt_doppelte",3,"Gibt es doppelte Werte?","Die Methode soll `true` liefern, wenn ein Wert mehr als einmal in `a` vorkommt. "+Z0,
R`boolean hatDoppelte(int[] a) {
  for (int k = 0; k < a.length; k++)
    for (int l = $1; l < a.length; l++)
      if (a[k] $2 a[l])
        return $3;
  return $4;
}`,["k + 1","k","0","==","=","!=","true","false"],["k + 1","==","true","false"],
"l beginnt bei k + 1: So wird jedes Paar nur einmal und nie ein Element mit sich selbst verglichen (mit l = k wäre immer a[k] == a[k]). = ist eine Zuweisung, kein Vergleich.");
zu("lt_bruch",3,"Klasse Bruch","Das Programm soll `0.75` ausgeben. "+Z0,
R`class Bruch {
  int z;
  int n;

  double wert() {
    return $1 z / n;
  }
}

void main() {
  Bruch b = $2 Bruch();
  b.z = 3;
  b.$3 = 4;
  IO.println(b.$4);
}`,["(double)","(int)","new","Bruch","n","z","wert()","wert","double"],["(double)","new","n","wert()"],
"Ohne (double) wäre 3 / 4 ganzzahlig 0. Objekte erzeugt new. Eine Methode ruft man immer mit Klammern auf: b.wert().");
zu("lt_binsuche",4,"Binäre Suche","Die Methode soll `x` im aufsteigend sortierten Array `a` binär suchen und die Position liefern, sonst -1. "+Z0,
R`int suche(int[] a, int x) {
  int links = 0, rechts = $1;
  while (links $2 rechts) {
    int m = (links + rechts) / 2;
    if (x < a[m])
      rechts = $3;
    else if (x > a[m])
      links = $4;
    else
      return m;
  }
  return -1;
}`,["a.length - 1","a.length","<=","<","m - 1","m","m + 1"],["a.length - 1","<=","m - 1","m + 1"],
"Der letzte gültige Index ist a.length - 1. Mit < statt <= wird ein Bereich aus genau einem Element nicht mehr geprüft (off-by-one, Folie 116). m selbst ist schon geprüft, darum m - 1 bzw. m + 1.");
zu("lt_minsort",4,"MinSort","Der Code soll `a` aufsteigend sortieren (Minimum suchen und nach vorne tauschen). "+Z0,
R`for (int i = 0; i < a.length $1; i++) {
  int min = $2;
  for (int j = $3; j < a.length; j++)
    if (a[j] < a[min])
      min = $4;
  int h = a[i];
  a[i] = a[min];
  a[min] = h;
}`,["- 1","+ 1","i","0","i + 1","j","a[j]"],["- 1","i","i + 1","j"],
"Das letzte Element steht am Ende automatisch richtig (a.length - 1). Die Minimumsuche beginnt bei Position i, verglichen wird ab i + 1. min merkt sich die Position j, nicht den Wert.");

/* ---------- Ausgabe ---------- */
au("lt_a_rueck",4,"Array rückwärts",R`int[] a = new int[] {3, 0, 2};
for(int i = a.length-1; i > 0; i--)
  a[i-1] = a[i] * 2;
IO.println(a[2] + a[0]);`,"10","i = 2: a[1] = 2 · 2 = 4. i = 1: a[0] = 4 · 2 = 8. i = 0 läuft nicht mehr (i > 0). a[2] + a[0] = 2 + 8 = 10 – zwei ints werden addiert, nicht aneinandergehängt.");
au("lt_a_vor",4,"Laufende Summe",R`int[] a = {1, 2, 3, 4};
for (int i = 1; i < a.length; i++)
  a[i] = a[i-1] + a[i];
IO.println(a[2] * 2);`,"12","Jedes Element wird zur Summe bis dorthin: 1, 3, 6, 10. a[2] = 6, mal 2 = 12.");
au("lt_a_zeiger",3,"Zwei Variablen, ein Array",R`int[] a = {5, 1, 4};
int[] b = a;
b[0] = a[2] + a[1];
IO.println(a[0] - b[1]);`,"4","b = a kopiert nur den Zeiger. b[0] = 4 + 1 = 5 ändert also auch a[0]. a[0] - b[1] = 5 - 1 = 4.");
au("lt_a_char",3,"Rechnen mit char",R`char c = 'a';
c += 3;
IO.println(c - 'a' + 1);`,"4","c += 3 macht aus 'a' ein 'd'. c - 'a' ist 3 (ein int), + 1 = 4.");
au("lt_a_char2",2,"char plus int",R`IO.println('a' + 1);`,"98","'a' + 1 ist eine int-Rechnung: Der Code von 'a' ist 97. Ein char käme nur mit (char) heraus.");
au("lt_a_str",2,"String zuerst",R`IO.println("" + 'a' + 1 + 2);`,"a12","Von links nach rechts: \"\" + 'a' ist der String \"a\", danach wird alles angehängt.");
au("lt_a_schl",4,"Geschachtelte Schleifen",R`int s = 0;
for (int i = 0; i < 5; i++)
  for (int j = i; j < 5; j++)
    s++;
IO.println(s);`,"15","Die innere Schleife läuft 5, 4, 3, 2, 1 Mal: 15.");
au("lt_a_mod",2,"Rest bei negativen Zahlen",R`IO.println(-17 % 5);`,"-2","Der Rest hat in Java das Vorzeichen der linken Zahl: -17 = -3 · 5 - 2.");
au("lt_a_div",2,"Division",R`double d = 7 / 2;
IO.println(d);`,"3.0","7 / 2 ist eine ganzzahlige Division (3), erst danach wird in double umgewandelt: 3.0.");
au("lt_a_quad",3,"Quadrate summieren",R`int[] a = new int[4];
for (int i = 0; i < a.length; i++)
  a[i] = i * i;
int s = 0;
for (int el : a)
  s += el;
IO.println(s);`,"14","a = {0, 1, 4, 9}, Summe 14.");
au("lt_a_charat",3,"Zeichen zählen",R`String s = "Informatik";
int n = 0;
for (int i = 0; i < s.length(); i++)
  if (s.charAt(i) == 'i' || s.charAt(i) == 'I')
    n++;
IO.println(n);`,"2","I am Anfang und i in „…tik“.");
au("lt_a_while",3,"while mit +=",R`int i = 0, s = 0;
while (i < 10) {
  i += 3;
  s += i;
}
IO.println(s);`,"30","i wird 3, 6, 9, 12 – die 12 wird noch addiert, weil erst danach geprüft wird: 3 + 6 + 9 + 12 = 30.");
au("lt_a_2d",3,"2D-Array",R`int[][] m = new int[3][2];
m[2][1] = 5;
IO.println(m.length * 10 + m[0].length + m[2][1]);`,"37","3 Zeilen, 2 Spalten: 3 · 10 + 2 + 5 = 37.");
au("lt_a_dowhile",3,"do-while",R`int k = 10, c = 0;
do {
  k /= 2;
  c++;
} while (k > 0);
IO.println(c);`,"4","k: 10 → 5 → 2 → 1 → 0, das sind 4 Durchläufe.");
au("lt_a_maxpos",3,"Position des Maximums",R`int[] a = {4, 8, 1, 9, 3};
int p = 0;
for (int i = 1; i < a.length; i++)
  if (a[i] >= a[p])
    p = i;
IO.println(p);`,"3","Das Maximum 9 steht an Index 3.");
au("lt_a_obj",4,"Objekte und Zeiger",R`class P {
  int x;
}

void main() {
  P a = new P();
  P b = a;
  a.x = 3;
  b.x += 4;
  P c = new P();
  c.x = a.x * 2;
  IO.println(c.x - b.x);
}`,"7","a und b sind dasselbe Objekt: x = 3 + 4 = 7. c ist ein neues Objekt mit 14. 14 - 7 = 7.",true);
au("lt_a_meth",4,"Parameter sind Kopien",R`int g(int a, int b) {
  a = a + b;
  return a * b;
}

void main() {
  int x = 2, y = 3;
  int z = g(x, y);
  IO.println(x + y + z);
}`,"20","In g ist a eine Kopie von x: a = 5, Rückgabe 5 · 3 = 15. x bleibt 2: 2 + 3 + 15 = 20.",true);
au("lt_a_arrmeth",4,"Array als Parameter",R`void f(int[] a, int n) {
  a[0] = 9;
  n = 9;
}

void main() {
  int[] arr = {1, 2};
  int n = 1;
  f(arr, n);
  IO.println(arr[0] + n);
}`,"10","Das Array wird über den Zeiger geändert (arr[0] = 9), n ist nur eine Kopie und bleibt 1: 9 + 1 = 10.",true);

/* ---------- Gültig? ---------- */
gu("lt_g_charcast","char[] arr = new char[1];\narr[0] = (char) ('a' + 2);",true,"'a' + 2 ist ein int (99), der Cast (char) macht daraus 'c'. Gültig.");
gu("lt_g_charplus","char c = 'a';\nc = c + 1;",false,"c + 1 ist ein int und kann ohne Cast keinem char zugewiesen werden. Richtig wäre c = (char) (c + 1); oder c++;");
gu("lt_g_charinc","char c = 'a';\nc++;",true,"++ (und +=) enthalten einen versteckten Cast – das ist erlaubt, c wird 'b'.");
gu("lt_g_charconst","char c = 'a' + 1;",true,"'a' + 1 ist ein konstanter Ausdruck, dessen Wert (98) in char passt. Der Compiler erlaubt das. (Mit einer Variablen statt 'a' ginge es nicht.)");
gu("lt_g_newleer","int[] a = new int[];",false,"Bei new muss die Länge oder eine Werteliste angegeben werden: new int[3] oder new int[]{1, 2}.");
gu("lt_g_newwerte","int[] a = new int[] {1, 2};",true,"Erzeugung mit Werteliste – gültig.");
gu("lt_g_klammer","int[] a;\na = {1, 2};",false,"{1, 2} allein geht nur direkt bei der Deklaration. Später braucht man a = new int[]{1, 2};");
gu("lt_g_strchar","String s = 'x';",false,"'x' ist ein char, kein String. Richtig: String s = \"x\";");
gu("lt_g_doubleint","double[] d = new int[3];",false,"int wird zwar automatisch zu double, ein int-Array aber nicht zu einem double-Array.");
gu("lt_g_longint","long l = 3;\nint i = l;",false,"long → int kann Information verlieren und braucht einen Cast: int i = (int) l;");
gu("lt_g_float","float f = 2.5;",false,"2.5 ist ein double-Literal. Richtig: float f = 2.5f;");
gu("lt_g_2d","int[][] m = new int[2][];\nm[0] = new int[4];",true,"Nur die Zeilenanzahl angeben und die Zeilen einzeln erzeugen ist erlaubt.");
gu("lt_g_intchar","int x = 'A' + 1;",true,"char wird automatisch zu int: x = 66.");
gu("lt_g_byte","byte b = 128;",false,"byte reicht nur von -128 bis 127.");
gu("lt_g_bool","boolean b = 0;",false,"In Java sind boolean und Zahlen nicht austauschbar. Nur true oder false.");
gu("lt_g_cstyle","int a[] = {1, 2, 3};",true,"Die eckigen Klammern dürfen auch hinter dem Namen stehen (C-Stil). Üblich ist int[] a.");
gu("lt_g_zweizaehler","for (int i = 0, j = 5; i < j; i++, j--) {\n}",true,"Mehrere Variablen im Initialisierungsteil und mehrere Ausdrücke im Aktualisierungsteil sind erlaubt.");
gu("lt_g_ifzuw","int x = 5;\nif (x = 5) {\n}",false,"x = 5 ist eine Zuweisung mit int-Ergebnis, if braucht einen boolean. Gemeint war ==.");
gu("lt_g_strindex","String s = \"abc\";\nchar c = s[0];",false,"Ein String ist kein Array. Richtig: s.charAt(0)");
gu("lt_g_cast","double d = 5;\nint n = (int) d;",true,"int → double geht automatisch, double → int mit Cast.");
gu("lt_g_strlen","String s = \"abc\";\nint n = s.length;",false,"Bei Strings ist length() eine Methode – mit Klammern.");
gu("lt_g_arrlen","int[] a = {1, 2};\nint n = a.length();",false,"Bei Arrays ist length ein Attribut – ohne Klammern.");
gu("lt_g_final","final int N = 3;\nN++;",false,"Einer final-Variablen kann nach der Initialisierung nichts mehr zugewiesen werden.");
gu("lt_g_finalspaet","final int N;\nN = 3;",true,"Eine lokale final-Variable darf genau einmal zugewiesen werden, auch nach der Deklaration.");
gu("lt_g_int30","int i = 3.0;",false,"3.0 ist double; double → int nur mit Cast.");
gu("lt_g_charstr","char c = \"a\";",false,"\"a\" ist ein String. char braucht einfache Anführungszeichen: 'a'.");

/* ---------- Folien 113–133: binäre Suche, Schleifenfehler, Overflow, Kap. 7 ---------- */
var N0=F.length;
lu("lt_f_binsuche",5,"Binäre Suche (VO-Programm)","Ergänzen Sie die binäre Suche aus dem VO-Programm BinaereSuche. `werte` ist aufsteigend sortiert, die Methode liefert die Position von `gesucht` oder -1.",
R`int suche(int[] werte, int gesucht) {
  int links = 0, rechts = werte.length __;
  int mitte = 0;
  while (links __ rechts) {
    mitte = (links + rechts) __ 2;
    if (gesucht < werte[mitte])
      rechts = __;
    else if (gesucht > werte[mitte])
      links = __;
    else
      links = __;   //gefunden: Schleife beenden
  }
  if (werte.length > 0 && werte[mitte] == gesucht)
    return mitte;
  return -1;
}`,[["- 1"],["<="],["/"],["mitte - 1"],["mitte + 1"],["rechts + 1"]],
"Startbereich ist das ganze Array (0 bis length - 1). Bei Treffer setzt das VO-Programm links = rechts + 1, damit die Bedingung links <= rechts falsch wird. Danach wird mit werte[mitte] == gesucht geprüft, ob wirklich gefunden wurde.",
"void main() {\n  int[] a = {3, 4, 5, 8, 11, 14, 15, 18};\n  IO.println(suche(a, 11));\n  IO.println(suche(a, 3));\n  IO.println(suche(a, 18));\n  IO.println(suche(a, 7));\n  IO.println(suche(new int[]{}, 1));\n}");
lu("lt_f_account",5,"Klasse Account (Folie 125–131)","Ergänzen Sie Klasse und Hauptprogramm so, dass `100.0` ausgegeben wird:",
R`class Account {
  double balance;
  String name;

  void deposit(double amount) {
    if (amount >= 0)
      balance = balance + __;
    else
      IO.println("Einzahlung unmoeglich");
  }

  __ getBalance() {
    return __;
  }
}

void main() {
  Account myAccount = __ Account();
  double now;
  myAccount.__(100);
  now = myAccount.__();
  IO.println(now);
}`,[["amount"],["double"],["balance"],["new"],["deposit"],["getBalance"]],
"Der formale Parameter amount wird wie eine Variable benutzt. Methode mit Rückgabewert: Typ (double) statt void, Rumpf mit return. Ein void-Aufruf ist eine Anweisung, ein Aufruf mit Rückgabewert steht in der Zuweisung now = …");
lu("lt_f_date",4,"Klasse Date (DateDemo)","Ergänzen Sie so, dass `Mai` ausgegeben wird:",
R`__ Date {
  int day;
  __ month;
  int year;
}

void main() {
  Date today = new Date();
  today.__ = 1;
  today.month = __;
  today.year = 2015;
  Date anyDay = __;
  anyDay.month = "Mai";
  IO.println(today.month);
}`,[["class"],["String"],["day"],["\"Februar\""],["today"]],
"anyDay = today kopiert nur den Zeiger. Darum ändert anyDay.month = \"Mai\" auch today.month. (Für \"Februar\" zählt auch jeder andere String.)");
lu("lt_f_max",3,"Methode mit zwei return (Folie 132)","Die Methode soll den größeren der beiden Werte liefern. Ergänzen Sie:",
R`int max(int x, int y) {
  if (x __ y)
    __ x;
  else
    return __;
}`,[[">"],["return"],["y"]],
"In einer Methode dürfen mehrere return-Anweisungen stehen. Jede beendet den Aufruf sofort.",
"void main() {\n  IO.println(max(3, 8));\n  IO.println(max(9, -1));\n  IO.println(max(4, 4));\n}");
lu("lt_f_voidreturn",3,"return; in einer void-Methode","Für n = 0 soll nur `nicht definiert` erscheinen, sonst der Kehrwert 1/n als Kommazahl. Ergänzen Sie:",
R`void druckeKehrwert(int n) {
  if (n == 0) {
    IO.println("nicht definiert");
    __;
  }
  IO.println(__ / n);
}`,[["return"],["1.0"]],
"return; ohne Wert beendet eine void-Methode vorzeitig (Folie 133). 1.0 / n ist eine double-Division; mit 1 / n käme bei 4 nur 0 heraus.",
"void main() {\n  druckeKehrwert(4);\n  druckeKehrwert(0);\n  druckeKehrwert(-2);\n}");
lu("lt_f_endlos",4,"Endlosschleife ausschließen (Folie 115)","Die Methode soll zählen, nach wie vielen Monaten das Guthaben positiv ist. Ist die Rate nicht größer als die Gebühr, würde die Schleife nie enden – dann soll sofort -1 zurückkommen. Ergänzen Sie:",
R`int monateBisPositiv(double guthaben, double rate, double gebuehr) {
  if (rate __ gebuehr)
    return -1;   //Zahlung zu gering
  int anz = 0;
  while (guthaben __ 0) {
    guthaben = guthaben - gebuehr + rate;
    anz__;
  }
  return anz;
}`,[["<="],["<="],["++","+=1"]],
"Die Schleife terminiert nur, wenn das Guthaben pro Monat wächst, also bei rate > gebuehr. Der seltene Fall rate <= gebuehr wird vorher ausgeschlossen – sonst Endlosschleife.",
"void main() {\n  IO.println(monateBisPositiv(-100, 30, 5));\n  IO.println(monateBisPositiv(-10, 5, 5));\n  IO.println(monateBisPositiv(20, 3, 2));\n}");
zu("lt_f_begriffe",3,"Begriffe zu Klassen und Methoden","Ordnen Sie den mit $x markierten Stellen im Kommentar den richtigen Begriff zu.",
R`class Account {                   // Account: $1
  double balance;                 // balance: $2

  double getBalance() {           // double: $3
    return balance;
  }

  void deposit(double amount) {   // amount: $4
    balance = balance + amount;
  }
}

void main() {
  Account k = new Account();      // new Account(): $5
  double howmuch = 20;
  k.deposit(howmuch);             // howmuch: $6
}`,["Klassenname","Instanzvariable (Attribut)","Rückgabetyp","formaler Parameter","Objekterzeugung","aktueller Parameter","Methodenrumpf","Methodenname","Konstante"],["Klassenname","Instanzvariable (Attribut)","Rückgabetyp","formaler Parameter","Objekterzeugung","aktueller Parameter"],
"Formale Parameter stehen im Methodenkopf (amount), aktuelle Parameter werden beim Aufruf übergeben (howmuch). Variablen der Klasse heißen Attribute oder Instanzvariablen.");
zu("lt_f_zeiger",3,"Zeiger auf dasselbe Objekt","Am Ende soll die Ausgabe `2` sein. "+Z0,
R`class Date {
  int day;
}

void main() {
  Date today, anyDay;
  today = $1 Date();
  today.day = 1;
  anyDay = $2;
  anyDay.$3 = 2;
  IO.println($4.day);
}`,["new","today","anyDay","null","day","Date","2"],["new","today","day",["today","anyDay"]],
"Nach anyDay = today zeigen beide Variablen auf dasselbe Objekt. Eine Änderung über anyDay sieht man auch über today. (Bei $4 wäre auch anyDay richtig.)");
zu("lt_f_overflow",3,"Overflow und Division durch 0 (Folie 117)","Welchen Wert haben die Variablen bzw. was passiert? Ordnen Sie zu.",
R`int a = Integer.MAX_VALUE + 1;   // a ist $1
double b = 1.0 / 0;              // b ist $2
double c = 0.0 / 0;              // c ist $3
int n = 0;
int d = 1 / n;                   // $4`,["-2147483648","2147483648","Infinity","NaN","0","Laufzeitfehler (ArithmeticException)","Compilerfehler"],["-2147483648","Infinity","NaN","Laufzeitfehler (ArithmeticException)"],
"Ganze Zahlen laufen über („wrap around“). Gleitkomma liefert Infinity bzw. NaN (Not a Number). Ganzzahlige Division durch 0 löst eine ArithmeticException aus.");
zu("lt_f_rueckgabe",3,"Passender Rückgabetyp","Setzen Sie bei jeder Methode den passenden Rückgabetyp ein. "+Z0,
R`$1 istGerade(int n) {
  return n % 2 == 0;
}

$2 halbe(int n) {
  return n / 2.0;
}

$3 zeige(int n) {
  IO.println(n);
}

$4 erstes(String s) {
  return s.charAt(0);
}`,["boolean","double","void","char","int","String"],["boolean","double","void","char"],
"Der Typ von return-Ausdruck und Rückgabetyp muss zusammenpassen. n / 2.0 ist double, charAt liefert char. Ohne return-Wert: void.");
au("lt_f_a_bin1",4,"Binäre Suche: Treffer",R`int[] werte = {3, 4, 5, 5, 8, 11, 14, 15, 15, 18};
int gesucht = 15;
int links = 0, rechts = werte.length - 1;
int mitte = 0, schritte = 0;
while (links <= rechts) {
  mitte = (links + rechts) / 2;
  if (gesucht < werte[mitte]) rechts = mitte - 1;
  else if (gesucht > werte[mitte]) links = mitte + 1;
  else links = rechts + 1;
  schritte++;
}
IO.println(schritte * 10 + mitte);`,"27","Schritt 1: mitte = 4, 8 < 15 → links = 5. Schritt 2: mitte = 7, werte[7] = 15: gefunden. 2 · 10 + 7 = 27.");
au("lt_f_a_bin2",4,"Binäre Suche: kein Treffer",R`int[] werte = {3, 4, 5, 5, 8, 11, 14, 15, 15, 18};
int gesucht = 6;
int links = 0, rechts = werte.length - 1;
int schritte = 0;
while (links <= rechts) {
  int mitte = (links + rechts) / 2;
  if (gesucht < werte[mitte]) rechts = mitte - 1;
  else if (gesucht > werte[mitte]) links = mitte + 1;
  else links = rechts + 1;
  schritte++;
}
IO.println(schritte + " " + links + " " + rechts);`,"4 4 3","mitte 4 (8 > 6) → rechts 3. mitte 1 (4 < 6) → links 2. mitte 2 (5 < 6) → links 3. mitte 3 (5 < 6) → links 4. Jetzt links > rechts: 4 Schritte.");
au("lt_f_a_over",3,"Overflow",R`int x = Integer.MAX_VALUE;
x += 2;
IO.println(x - Integer.MIN_VALUE);`,"1","MAX + 1 ist MIN, MAX + 2 ist MIN + 1. Minus MIN ergibt 1.");
au("lt_f_a_inf",2,"Infinity",R`IO.println(5 / 0.0 + " " + 0 / 5);`,"Infinity 0","5 / 0.0 ist eine double-Division: Infinity. 0 / 5 ist ganz normal 0.");
au("lt_f_a_off",3,"Off-by-one",R`int z = 0;
for (int i = 0; i <= 10; i += 2)
  z++;
IO.println(z);`,"6","i = 0, 2, 4, 6, 8, 10 – mit <= ist die 10 dabei: 6 Durchläufe.");
au("lt_f_a_double",3,"== bei Kommazahlen",R`double d = 0;
for (int i = 0; i < 10; i++)
  d += 0.1;
IO.println(d == 1.0);`,"false","0.1 ist als double nicht exakt darstellbar; die Summe ist 0.9999999999999999. Darum Kommazahlen nicht mit == vergleichen (Folie 116).");
au("lt_f_a_konto",4,"Zwei Variablen, ein Konto",R`class Account {
  double balance;

  void deposit(double amount) {
    balance = balance + amount;
  }

  double getBalance() {
    return balance;
  }
}

void main() {
  Account a = new Account();
  Account b = new Account();
  a.deposit(10);
  b = a;
  b.deposit(5);
  IO.println(a.getBalance());
}`,"15.0","Nach b = a zeigen beide auf das erste Konto (das zweite ist nicht mehr erreichbar). 10 + 5 = 15.0.",true);
au("lt_f_a_reihe",3,"Reihenfolge der Aufrufe",R`int p(int x) {
  IO.print("p" + x + " ");
  return x * 2;
}

void main() {
  int r = p(1) + p(3);
  IO.println(r);
}`,"p1 p3 8","Erst wird p(1) ausgeführt (gibt p1 aus, liefert 2), dann p(3) (p3, liefert 6). Danach println mit 8.",true);
au("lt_f_a_voidret",3,"return; in einer Schleife",R`void f(int n) {
  for (int i = 1; i <= n; i++) {
    if (i * i > n)
      return;
    IO.print(i + " ");
  }
}

void main() {
  f(10);
  IO.println("ende");
}`,"1 2 3 ende","Bei i = 4 ist 16 > 10: return; beendet die ganze Methode (nicht nur die Schleife). Danach geht es in main weiter.",true);
au("lt_f_a_null",2,"Standardwerte",R`class K {
  String name;
  int n;
}

void main() {
  K k = new K();
  IO.println(k.name + k.n);
}`,"null0","Ein neues Objekt hat für String-Attribute null und für Zahlen 0.",true);
var DCL="class Date {\n  int day;\n}\n\n";
gu("lt_f_g_uninit",DCL+"void main() {\n  Date d;\n  d.day = 1;\n}",false,"d ist nur deklariert und hat keinen Wert – der Compiler meldet „variable d might not have been initialized“. Erst new erzeugt ein Objekt.",true);
gu("lt_f_g_null",DCL+"void main() {\n  Date d = null;\n  d.day = 1;\n}",true,"Das ist gültiger Code (er kompiliert). Beim Ausführen gibt es aber eine NullPointerException, weil d auf kein Objekt zeigt.",true);
gu("lt_f_g_voidwert","void f() {\n  return 1;\n}",false,"Eine void-Methode darf keinen Wert zurückgeben. Nur return; ist erlaubt.",true);
gu("lt_f_g_missing","int f(int x) {\n  if (x > 0)\n    return 1;\n}",false,"Für x <= 0 gibt es kein return: „missing return statement“.",true);
gu("lt_f_g_voidret","void f(int x) {\n  if (x < 0)\n    return;\n  IO.println(x);\n}",true,"return; in einer void-Methode beendet sie vorzeitig – erlaubt.",true);
gu("lt_f_g_div0","int x = 1 / 0;",true,"Es kompiliert! Der Fehler (ArithmeticException) kommt erst beim Ausführen – ein Laufzeitfehler, kein Compilerfehler.");
gu("lt_f_g_new","Date d = new Date;",false,"Nach dem Klassennamen gehören runde Klammern: new Date().");
gu("lt_f_g_long","long big = 2147483648;",false,"Ganzzahlige Literale sind int, und 2147483648 ist um 1 zu groß. Richtig: 2147483648L.");
gu("lt_f_g_maxplus","int m = Integer.MAX_VALUE + 1;",true,"Kompiliert ohne Fehler – das Ergebnis läuft einfach über und ist -2147483648.");
gu("lt_f_g_ohneobj",R`class A {
  void hallo() {
    IO.println("Hallo");
  }
}

void main() {
  A.hallo();
}`,false,"Eine Methode einer anderen Klasse braucht ein Objekt: A a = new A(); a.hallo(); (Folie 129).",true);
F.forEach(function(q,i){if(i>=N0||/^lt_(binsuche|bruch|konto|a_obj)$/.test(q.id))q.f113=true});

window.LTF={fragen:F};

/* ---------- Bewertung ---------- */
var TYP={luecke:"Lückentext",zuordnung:"Zuordnung",ausgabe:"Ausgabe",gueltig:"True / False",mehrfach:"Mehrfachauswahl",reihenfolge:"Reihenfolge",code:"Code schreiben"};
function norm(s){return String(s==null?"":s).replace(/\s+/g,"").replace(/;+$/,"")}
function fill(q,arr){var i=0;return q.code.replace(/__/g,function(){return arr[i++]})}
function runOut(src,inp){try{var c=MJ.compile(src);if(c.errors.length)return null;var r=MJ.run(c,inp||[],{maxSteps:200000});return r.error?null:r.stdout}catch(e){return null}}
function runAll(q,src){var ins=q.inps||[[]],o="";for(var i=0;i<ins.length;i++){var r=runOut(src,ins[i]);if(r==null)return null;o+=r+"\u0001"}return o}
function lsrc(q,arr){var c=fill(q,arr);return q.wrap?q.wrap.replace("@@",function(){return c}):c+"\n"+(q.main||"")}
function rsrc(q,arr){var c=arr.join("\n");return q.wrap.replace("@@",function(){return c})}
function csrc(q,c){return c+"\n"+(q.main||"")}
function grade(q,a){
  if(q.typ==="luecke"){
    var parts=q.b.map(function(alts,i){var v=norm(a&&a[i]);return !!v&&alts.some(function(x){return norm(x)===v})});
    if(parts.indexOf(false)>=0&&!q.norun&&window.MJ&&a&&a.every(function(v){return norm(v)})){
      var soll=runAll(q,lsrc(q,q.b.map(function(x){return x[0]}))), ist=runAll(q,lsrc(q,a));
      if(soll!=null&&ist===soll) parts=parts.map(function(){return true});
    }
    return {pts:parts.filter(Boolean).length/parts.length,parts:parts};
  }
  if(q.typ==="mehrfach"){var hit=0,wrong=0;q.opts.forEach(function(o,i){var sel=!!(a&&a[i]),r=q.richtig.indexOf(i)>=0;if(sel&&r)hit++;if(sel&&!r)wrong++});return {pts:Math.max(0,(hit-wrong)/q.richtig.length)}}
  if(q.typ==="reihenfolge"){
    var pr=q.lines.map(function(l,i){return !!a&&a[i]===l});
    if(pr.indexOf(false)>=0&&window.MJ&&a&&a.every(Boolean)){var so=runAll(q,rsrc(q,q.lines)),is=runAll(q,rsrc(q,a));if(so!=null&&is===so)pr=pr.map(function(){return true})}
    return {pts:pr.filter(Boolean).length/pr.length,parts:pr};
  }
  if(q.typ==="code"){
    if(!a||!a.trim()||norm(a)===norm(q.start)) return {pts:0,msg:"Noch nichts geschrieben."};
    if(!window.MJ) return {pts:0,msg:"Prüfen nicht möglich."};
    var cc=MJ.compile(csrc(q,a));
    if(cc.errors.length) return {pts:0,msg:"Compilerfehler: "+cc.errors[0].msg+(cc.errors[0].line?" (Zeile "+cc.errors[0].line+")":"")};
    var ins=q.inps||[[]], okc=0, first=null;
    ins.forEach(function(inp){var so=runOut(csrc(q,q.loesung),inp), r=MJ.run(cc,inp,{maxSteps:200000}), is=r.error?null:r.stdout; if(is===so)okc++; else if(!first)first={soll:so,ist:is,err:r.error&&r.error.msg,inp:inp}});
    return {pts:okc/ins.length,first:first,n:ins.length,okc:okc};
  }
  if(q.typ==="zuordnung"){var p=q.ans.map(function(x,i){return !!a&&!!a[i]&&(Array.isArray(x)?x.indexOf(a[i])>=0:a[i]===x)});return {pts:p.filter(Boolean).length/p.length,parts:p}}
  if(q.typ==="ausgabe"){var v=String(a==null?"":a).trim().replace(/\s+/g," "),ok=v===q.soll;if(!ok&&v!==""&&!isNaN(v)&&!isNaN(q.soll))ok=Number(v)===Number(q.soll);return {pts:ok?1:0}}
  return {pts:a===q.ok?1:0};
}
function hl(s){return s.split("\n").map(hlJava).join("\n")}

/* ---------- Darstellung ---------- */
function body(q,pre,a){
  var h='<p class="ltq">'+fmt(q.text).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>")+'</p>';
  if(q.typ==="luecke"){
    var seg=q.code.split("__");
    h+='<pre class="code ltcode">'+seg.map(function(s,i){return hl(s)+(i<seg.length-1?'<input class="ltin" id="'+pre+i+'" size="'+Math.max(4,q.b[i][0].length+2)+'" placeholder="…" autocomplete="off" autocapitalize="off" spellcheck="false" value="'+esc(a&&a[i]||"")+'">':"")}).join("")+'</pre>';
  } else if(q.typ==="zuordnung"){
    var seg2=q.code.split(/\$(\d)/), c="";
    for(var i=0;i<seg2.length;i++) c+=i%2?'<b class="ltd">$'+seg2[i]+'</b>':hl(seg2[i]);
    h+='<pre class="code">'+c+'</pre><div class="ltz">';
    var opts=q._o||(q._o=shuffle(q.opts));
    q.ans.forEach(function(x,j){h+='<label><span'+(q.labels?' style="width:auto;min-width:4.5em"':'')+'>'+esc(q.labels?q.labels[j]:'$'+(j+1))+'</span><select id="'+pre+j+'"><option value="">Auswahl …</option>'+opts.map(function(o){return '<option'+(a&&a[j]===o?' selected':'')+'>'+esc(o)+'</option>'}).join("")+'</select></label>'});
    h+='</div>';
  } else if(q.typ==="mehrfach"){
    if(q.code) h+='<pre class="code">'+hl(q.code)+'</pre>';
    h+='<div class="ltmf">'+q.opts.map(function(o,i){return '<label><input type="checkbox" id="'+pre+i+'"'+(a&&a[i]?' checked':'')+'>'+(q.codeOpts?'<pre class="code">'+hl(o)+'</pre>':'<span>'+fmt(o)+'</span>')+'</label>'}).join("")+'</div><p class="sm mut">Mehrere Antworten können richtig sein. Falsch angekreuzte ziehen Punkte ab.</p>';
  } else if(q.typ==="reihenfolge"){
    if(q.code) h+='<pre class="code">'+hl(q.code)+'</pre>';
    var ro=q._o||(q._o=shuffle(q.lines.map(function(l,i){return i})));
    h+='<div class="ltz ltrf">'+q.lines.map(function(l,j){return '<label><span>'+(j+1)+'.</span><select id="'+pre+j+'"><option value="">Zeile wählen …</option>'+ro.map(function(k){return '<option value="'+k+'"'+(a&&a[j]===q.lines[k]?' selected':'')+'>'+esc(q.lines[k].replace(/\n/g,"  ⏎  "))+'</option>'}).join("")+'</select></label>'}).join("")+'</div>';
  } else if(q.typ==="code"){
    h+=(q.code?'<pre class="code">'+hl(q.code)+'</pre>':'')+'<textarea class="ltcodeed" id="'+pre+'0" rows="'+Math.max(8,(a||q.start).split("\n").length+3)+'" spellcheck="false" autocapitalize="off">'+esc(a==null?q.start:a)+'</textarea>';
  } else if(q.typ==="ausgabe"){
    h+='<pre class="code">'+hl(q.code)+'</pre><input class="ltans" id="'+pre+'0" placeholder="Deine Antwort" autocomplete="off" autocapitalize="off" spellcheck="false" value="'+esc(a==null?"":a)+'"><p class="sm mut">Genau die Ausgabe eintippen (Zahl oder Text).</p>';
  } else {
    h+='<pre class="code">'+hl(q.code)+'</pre><div class="lttf">'+[["True",true],["False",false]].map(function(o){return '<label><input type="radio" name="'+pre+'" value="'+o[1]+'"'+(a===o[1]?' checked':'')+'> '+o[0]+'</label>'}).join("")+'</div>';
  }
  return h;
}
function read(q,pre){
  if(q.typ==="luecke") return q.b.map(function(x,i){var e=document.getElementById(pre+i);return e?e.value:""});
  if(q.typ==="zuordnung") return q.ans.map(function(x,i){var e=document.getElementById(pre+i);return e?e.value:""});
  if(q.typ==="ausgabe"||q.typ==="code"){var e=document.getElementById(pre+"0");return e?e.value:""}
  if(q.typ==="mehrfach") return q.opts.map(function(o,i){var e=document.getElementById(pre+i);return !!(e&&e.checked)});
  if(q.typ==="reihenfolge") return q.lines.map(function(l,i){var e=document.getElementById(pre+i);return e&&e.value!==""?q.lines[+e.value]:""});
  var r=document.querySelector('input[name="'+pre+'"]:checked');return r?r.value==="true":null;
}
function feedback(q,a,g,nurLsg){
  var full=g.pts===1, h='<div class="fbx '+(nurLsg?"tip":full?"good":g.pts>0?"tip":"bad")+'"><b>'+(nurLsg?"Lösung":full?"✓ Richtig!":g.pts>0?"Teilweise richtig ("+Math.round(g.pts*100)+" %)":"✗ Leider falsch")+'</b>';
  if(q.typ==="luecke"){
    var i=0;
    h+='<p class="sm">Lösung'+(q.b.some(function(x){return x.length>1})?' (auch andere korrekte Varianten zählen)':'')+':</p><pre class="code">'+q.code.split("__").map(function(s,k,all){return hl(s)+(k<all.length-1?'<mark class="'+(g.parts[k]?"ok":"no")+'">'+esc(q.b[k][0])+'</mark>':"")}).join("")+'</pre>';
  } else if(q.typ==="zuordnung"){
    h+='<ul class="ltres">'+q.ans.map(function(x,j){return '<li class="'+(g.parts[j]?"ok":"no")+'">'+esc(q.labels?q.labels[j]:'$'+(j+1))+': <code>'+esc(Array.isArray(x)?x.join(" oder "):x)+'</code>'+(g.parts[j]?"":' <span class="mut">(deine Wahl: '+esc(a&&a[j]||"–")+')</span>')+'</li>'}).join("")+'</ul>';
  } else if(q.typ==="mehrfach"){
    h+='<ul class="ltres">'+q.opts.map(function(o,i){var r=q.richtig.indexOf(i)>=0, sel=!!(a&&a[i]);return '<li class="'+(r?"ok":sel?"no":"")+'">'+(r?"✓ richtig":"✗ falsch")+(sel?" · angekreuzt":"")+(q.codeOpts?'<pre class="code">'+hl(o)+'</pre>':': '+fmt(o))+'</li>'}).join("")+'</ul>';
  } else if(q.typ==="reihenfolge"){
    h+='<p class="sm">Richtige Reihenfolge'+(q.wrap?' (eine andere Reihenfolge, die dasselbe tut, zählt auch)':'')+':</p><pre class="code">'+q.lines.map(function(l,i){return '<mark class="'+(g.parts[i]?"ok":"no")+'">'+(i+1)+'.</mark> '+hl(l)}).join("\n")+'</pre>';
  } else if(q.typ==="code"){
    if(g.msg) h+='<p>'+esc(g.msg)+'</p>';
    if(g.n) h+='<p>'+g.okc+' von '+g.n+' Tests bestanden.</p>';
    if(g.first) h+='<p class="sm">Test'+(g.first.inp.length?' mit Eingabe '+esc(g.first.inp.join(", ")):'')+' – erwartet:</p><pre class="code">'+esc(g.first.soll||"")+'</pre><p class="sm">'+(g.first.err?'Fehler: '+esc(g.first.err):'deine Ausgabe:')+'</p>'+(g.first.err?'':'<pre class="code">'+esc(g.first.ist||"")+'</pre>');
    h+='<details class="sold"'+(nurLsg?' open':'')+'><summary>Musterlösung</summary><pre class="code">'+hl(q.loesung)+'</pre></details>';
  } else if(q.typ==="ausgabe"){
    h+='<p>Richtige Ausgabe: <code>'+esc(q.soll)+'</code>'+(full?"":' · deine Antwort: <code>'+esc(a||"–")+'</code>')+'</p>';
  } else h+='<p>Richtig ist <b>'+(q.ok?"True":"False")+'</b>.</p>';
  return h+'<p>'+fmt(q.e)+'</p>'+(window.ltSteps?ltSteps(q.id):'')+'</div>';
}
LTF.body=body;LTF.feedback=feedback;LTF.hl=hl;LTF.typ=function(t){return TYP[t]};
var CSS='.ltq{font-size:15.5px;line-height:1.6;margin:.2rem 0 .6rem}.ltin{font:inherit;font-size:13px;padding:1px 5px;border:1px solid var(--accent);border-radius:5px;background:var(--card);color:var(--ink);min-width:3ch}'+
'.ltans{font:inherit;font-family:ui-monospace,Menlo,monospace;font-size:15px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);width:min(320px,100%)}'+
'.ltd{color:var(--accent);background:var(--accent-bg);border-radius:4px;padding:0 3px}.ltz{display:grid;gap:8px;margin:0 0 1rem}.ltz label{display:flex;gap:12px;align-items:center}.ltz span{font-weight:600;width:2.2em}'+
'.ltz select{font:inherit;font-family:ui-monospace,Menlo,monospace;font-size:14px;padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);min-width:min(240px,70vw)}'+
'.lttf{display:grid;gap:8px;margin:0 0 1rem}.lttf label{display:flex;gap:10px;align-items:center;padding:.6rem .9rem;border:1px solid var(--line);border-radius:10px;background:var(--card);cursor:pointer}'+
'mark.ok{background:var(--ok-bg);color:var(--ok);border-radius:4px;padding:0 3px;font-weight:600}mark.no{background:var(--bad-bg);color:var(--bad);border-radius:4px;padding:0 3px;font-weight:600}'+
'.ltres{margin:.3rem 0 .5rem 1.2rem}.ltres li.ok{color:var(--ok)}.ltres li.no{color:var(--bad)}.ltmeta{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:.2rem 0 .8rem}'+
'.ltbar{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:.6rem 1rem;margin-bottom:1rem}'+
'.ltwarn{font-size:13px;color:var(--muted);margin-top:1rem}'+
'.ltmf{display:grid;gap:8px;margin:0 0 .4rem}.ltmf label{display:flex;gap:10px;align-items:flex-start;padding:.55rem .9rem;border:1px solid var(--line);border-radius:10px;background:var(--card);cursor:pointer}.ltmf input{margin-top:.3rem}.ltmf pre.code{margin:0;flex:1;padding:.4rem .7rem;font-size:13px}'+
'.ltrf select{min-width:min(420px,75vw)}.ltcodeed{width:100%;font-family:ui-monospace,Menlo,monospace;font-size:13.5px;line-height:1.5;padding:.7rem .9rem;border:1px solid var(--accent);border-radius:10px;background:var(--card);color:var(--ink);margin:0 0 1rem;tab-size:2}'+
'.ltres pre.code{margin:.2rem 0 .4rem}.mtsec{margin-top:1.4rem}'+
'.vbcard{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:14px;padding:1rem 1.1rem;margin-bottom:12px}.vbhead{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between}.vbhead h2{font-size:18px;font-weight:600;margin:.1rem 0}.vbhead .mstep{font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--accent)}.vbcard details.themen{margin-top:.8rem;border:none;background:var(--soft)}';
var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);

/* ---------- Seiten ---------- */
var GN={fotos:"Deine bisherigen Tests",vorbereitung:"Wochentest 6–8 vorbereiten",minitests:"Alte Mini-Tests 2020",fragen:"Fragen nach Typ"};
var VBT={"06":"Arrays & Methoden","07":"2D-Arrays & Klassen mit Arrays","08":"Vererbung"};
function groupOf(q){return q.ft?"fotos":q.vb?"vorbereitung":q.mt?"minitests":"fragen"}
function groupList(g){return F.filter(function(q){return groupOf(q)===g})}
var CR=function(){var x=[[FACH.java.name,"#/java"],["Wochentests","#/java/livetest"]];for(var i=0;i<arguments.length;i++)x.push(arguments[i]);return crumbs(x)};
window.ltStop=function(){if(LT.timer){clearInterval(LT.timer);LT.timer=null}};
var LT={};
function okMap(){return store("lt_ok")||{}}
function nOk(L){var ok=okMap();return L.filter(function(q){return ok[q.id]}).length}
function qLink(q,i,ok,extra){return '<a class="topic" href="#/java/livetest/'+q.id+'"><span class="num'+(ok[q.id]?' ok':'')+'">'+(ok[q.id]?'✓':i+1)+'</span><div><h3>'+esc(q.titel)+'</h3><p class="meta">'+(extra||'')+TYP[q.typ]+' · '+q.min+' min</p></div></a>'}
function fold(title,sub,inner,open){return '<details class="themen"'+(open?' open':'')+'><summary><span>'+title+'</span><span class="mut sm">'+sub+'</span></summary><div class="topics">'+inner+'</div></details>'}
function randBox(){
  var best=store("lt_best");
  return '<div class="fbx tip"><b>Zufälliger Testlauf</b><p>Eine Frage pro Seite, <b>kein Zurück</b>, Zeitlimit wie im Test. Am Ende Punkte, Note und alle Lösungen.'+(best!=null?' Bestes Ergebnis bisher: '+best+' %.':'')+'</p><div class="row" style="margin-top:.6rem"><span class="sm" style="min-width:9em">Alles gemischt:</span>'+[6,10,15].map(function(n,i){return '<button class="btn'+(i===1?" pr":"")+'" data-n="'+n+'">'+n+' Fragen</button>'}).join("")+'</div><div class="row" style="margin-top:.5rem"><span class="sm" style="min-width:9em">Nur Folien 113–133:</span>'+[6,10,15].map(function(n){return '<button class="btn" data-n="'+n+'" data-f="1">'+n+' Fragen</button>'}).join("")+'</div></div>';
}
window.ltVbStart=function(k){vbStart(k)};
function vbStart(k){var pool=shuffle(F.filter(function(q){return q.vb===k||q.mt===k}));var p5=[],ty={};pool.forEach(function(q){if(p5.length<5&&!ty[q.typ]){ty[q.typ]=1;p5.push(q)}});pool.forEach(function(q){if(p5.length<5&&p5.indexOf(q)<0)p5.push(q)});ltStartIds(p5.map(function(q){return q.id}))}
function bind(){
  app.querySelectorAll("[data-n]").forEach(function(b){b.onclick=function(){ltStart(+b.dataset.n,!!b.dataset.f)}});
  app.querySelectorAll("[data-vb]").forEach(function(b){b.onclick=function(){vbStart(b.dataset.vb)}});
  app.querySelectorAll("[data-mt]").forEach(function(b){b.onclick=function(){ltStartIds(F.filter(function(q){return q.mt===b.dataset.mt}).map(function(q){return q.id}))}});
  app.querySelectorAll("[data-ft]").forEach(function(b){b.onclick=function(){ltStartIds(F.filter(function(q){return q.ft===b.dataset.ft}).map(function(q){return q.id}))}});
}
window.ltHome=function(){
  setAccent("java");
  var h=CR();
  h+='<div class="th"><span class="tag">Java · Proseminar</span><h1>Wochentests (PS-Tests)</h1></div>';
  h+='<p class="lead">Alles für die wöchentlichen Tests im Proseminar – im gleichen Format wie im Test: Lücken füllen, zuordnen, Ausgabe vorhersagen, True/False, Mehrfachauswahl und kurze Methoden schreiben.</p><p class="sm mut">Die <b>Livetests</b> (selbst programmieren) findest du im eigenen Bereich <a href="#/java/livetests">Livetests</a>.</p>';
  var V=groupList("vorbereitung"), M=groupList("minitests"), Q=groupList("fragen"), FT=groupList("fotos");
  var C=[["Als Nächstes · wichtig","🎯","Wochentest 6–8 vorbereiten","Erst lernen (Grundsätze, Merksätze, Fallen), dann Übungstests zu den nächsten Wochentests: Arrays & Methoden, 2D-Arrays & Klassen, Vererbung. Jeder Durchgang zieht andere Fragen.",V.length+" Fragen · "+nOk(V)+" gelöst","#/java/livetest/vorbereitung"],
         ["Original","📸","Deine bisherigen Wochentests","Die Fragen von deinen Fotos der bisherigen wöchentlichen PS-Tests (Ausdrücke, if/while, Strings, Arrays, 2D-Arrays) – mit richtigen Lösungen und Erklärungen, als ganzer Test nachspielbar.",FT.length+" Fragen · "+nOk(FT)+" gelöst","#/java/livetest/fotos"],
         ["Zum Nachspielen","📄","Alte Mini-Tests 2020 (Test 01–08)","Die Mini-Tests aus dem PS-PDF von 2020 mit richtigen Lösungen – einzeln üben oder einen ganzen Test mit Zeitlimit nachspielen.",M.length+" Fragen · "+nOk(M)+" gelöst","#/java/livetest/minitests"],
         ["Zum Üben","☑","Fragen nach Typ","Weitere Fragen im Testformat: Lückentext, Zuordnung, Ausgabe, True/False – zu allen Kapiteln, auch nur zu den Folien 113–133. Mit zufälligem Testlauf.",Q.length+" Fragen · "+nOk(Q)+" gelöst","#/java/livetest/fragen"]];
  h+='<div class="modes">'+C.map(function(m,i){return '<a class="mode" href="'+m[5]+'"'+(i===0?' style="grid-column:1/-1"':'')+'><span class="mstep">'+m[0]+'</span><span class="mic">'+m[1]+'</span><b>'+m[2]+'</b><span class="mt">'+m[3]+'</span><span class="stat">'+m[4]+'</span></a>'}).join("")+'</div>';
  app.innerHTML=h; bind();
};
window.ltList=function(g){
  setAccent("java");
  var ok=okMap(), h=CR([GN[g]]);
  if(g==="fotos"){
    h+='<div class="th"><span class="tag">PS-Tests</span><h1>Deine bisherigen Wochentests</h1></div><p class="lead">Nachgebaut nach deinen Fotos – gleiche Fragen, gleiches Format. Die Lösungen sind mit Java geprüft. Gut zum Wiederholen: Genau so fragen sie in den wöchentlichen Tests.</p>';
    var FTT={"1":["Wochentest 1 · Ausdrücke & Variablen","Punkt vor Strich, Mittelwert, Intervall"],"2":["Wochentest 2 · if & while","Aussagen, Bedingungen, Schleife"],"3":["Wochentest 3 · Strings & boolean","charAt, length(), Zählen, boolesche Ausdrücke"],"5":["Wochentest 5 · Arrays & char","Maximum, Zeichen vergleichen, Ausgabe, char-Cast"],"6":["Wochentest 6 · 2D-Arrays","rotate90 reparieren, Spur einer Matrix, transform, gültiger Code"]};
    ["6","5","3","2","1"].forEach(function(k){
      var L=F.filter(function(q){return q.ft===k}); if(!L.length) return;
      var mn=L.reduce(function(x,q){return x+q.min},0);
      h+='<div class="vbcard"><div class="vbhead"><div><span class="mstep">'+esc(FTT[k][0])+'</span><h2>'+esc(FTT[k][1])+'</h2><p class="sm mut">'+L.length+' Fragen · '+mn+' min · '+nOk(L)+' gelöst</p></div><button class="btn pr" data-ft="'+k+'">Test nachspielen</button></div>'+fold("Fragen einzeln",L.length+" Fragen",L.map(function(q,i){return qLink(q,i,ok)}).join(""))+'</div>';
    });
  } else if(g==="vorbereitung"){
    h+='<div class="th"><span class="tag">PS-Tests</span><h1>Wochentest 6–8 vorbereiten</h1></div><p class="lead">Für jeden Test: <b>① Lernen</b> – Grundsätze, Merksätze und Fallen mit Beispielen. Dann <b>② Übungstest</b> – 5 zufällige Fragen wie im echten Test, mehrmals machen (jedes Mal andere Fragen). <b>③ Lösungen erklärt</b> – alle Fragen mit Lösung Schritt für Schritt: warum der Code genau so ist. Darunter alle Fragen zum Einzelüben.</p>';
    ["06","07","08"].forEach(function(k){
      var L=F.filter(function(q){return q.vb===k}), O=F.filter(function(q){return q.mt===k});
      h+='<div class="vbcard"><div class="vbhead"><div><span class="mstep">Wochentest '+(+k)+'</span><h2>'+esc(VBT[k])+'</h2><p class="sm mut">'+(L.length+O.length)+' Fragen ('+L.length+' neu + '+O.length+' aus Mini-Test '+k+' von 2020) · '+nOk(L.concat(O))+' gelöst'+(k==="08"?' · Vererbung kam in der VO noch nicht dran':'')+'</p></div><div class="row">'+(window.LTLERN&&LTLERN[k]?'<a class="btn" href="#/java/livetest/lernen/'+k+'">① Lernen'+(function(){var m=store("lern_"+k)||{},n=Object.keys(m).filter(function(x){return m[x]}).length;return n?' ('+n+'/'+LTLERN[k].check.length+' ✓)':''})()+'</a>':'')+'<button class="btn pr" data-vb="'+k+'">② Übungstest</button>'+(window.ltLsg?'<a class="btn" href="#/java/livetest/loesungen/'+k+'">③ Lösungen erklärt</a>':'')+'</div></div>';
      h+=fold("Alle Fragen einzeln",L.length+O.length+" Fragen",L.map(function(q,i){return qLink(q,i,ok)}).join("")+O.map(function(q,i){return qLink(q,L.length+i,ok,'<span class="stat" style="margin-right:6px">Mini-Test '+k+' (2020)</span>')}).join(""))+'</div>';
    });
  } else if(g==="minitests"){
    h+='<div class="th"><span class="tag">PS-Tests</span><h1>Alte Mini-Tests 2020 (Test 01–08)</h1></div><p class="lead">Aus PS_miniTestFragen2020.pdf, umgestellt auf IO.println/IO.readln. Das PDF zeigt einen bewerteten Versuch – manche Antworten dort sind falsch; die Lösungen hier sind neu erarbeitet und mit Java geprüft.</p>';
    var MT={};F.forEach(function(q){if(q.mt)(MT[q.mt]=MT[q.mt]||[]).push(q)});
    var TH={"01":"Variablen, Typen, Ausgabe","02":"if, while","03":"Methoden, Schleifen","04":"Schleifen, do-while","05":"Arrays","06":"Arrays & Methoden","07":"2D-Arrays & Klassen","08":"Vererbung"};
    Object.keys(MT).sort().forEach(function(k){
      var L=MT[k], mn=L.reduce(function(x,q){return x+q.min},0);
      h+='<div class="vbcard"><div class="vbhead"><div><span class="mstep">Mini-Test '+k+'</span><h2>'+esc(TH[k]||"")+'</h2><p class="sm mut">'+L.length+' Fragen · '+mn+' min · '+nOk(L)+' gelöst</p></div><button class="btn" data-mt="'+k+'">Test nachspielen</button></div>'+fold("Fragen einzeln",L.length+" Fragen",L.map(function(q,i){return qLink(q,i,ok)}).join(""))+'</div>';
    });
  } else {
    h+='<div class="th"><span class="tag">PS-Tests</span><h1>Fragen nach Typ</h1></div><p class="lead">Fragen im Format der Wochentests zu allen Kapiteln. Fragen mit dem Etikett „Folien 113–133“ gehören zum neuesten Stoff.</p>'+randBox();
    ["luecke","zuordnung","ausgabe","gueltig"].forEach(function(t){
      var L=F.filter(function(q){return q.typ===t&&groupOf(q)==="fragen"});
      h+=fold(TYP[t],L.length+" Fragen · "+nOk(L)+" gelöst",L.map(function(q,i){return qLink(q,i,ok,q.f113?'<span class="stat" style="margin-right:6px">Folien 113–133</span>':'')}).join(""));
    });
  }
  app.innerHTML=h; bind();
};
window.ltShow=function(id){
  setAccent("java");
  var q=qById(id); if(!q){location.hash="#/java/livetest";return}
  var g=groupOf(q), L=groupList(g), qi=L.indexOf(q);
  var where=q.ft?"Bisheriger Wochentest":q.vb?"Wochentest "+(+q.vb)+" vorbereiten":q.mt?"Mini-Test "+q.mt+" (2020)":TYP[q.typ];
  var h=CR([GN[g],"#/java/livetest/"+g],[q.titel]);
  h+='<div class="ltmeta"><span class="stat">'+esc(where)+'</span><span class="stat">'+TYP[q.typ]+'</span><span class="stat">'+q.min+' min</span><span class="mut sm">Frage '+(qi+1)+' von '+L.length+'</span></div>';
  h+='<div class="task" style="white-space:normal">'+body(q,"lq")+'<div class="row"><button class="btn pr" id="ltchk">Prüfen</button><button class="btn" id="ltsol">Lösung zeigen</button></div></div><div id="ltfb"></div>';
  h+='<div class="pn">'+(qi>0?'<a href="#/java/livetest/'+L[qi-1].id+'"><small>← vorherige Frage</small>'+esc(L[qi-1].titel)+'</a>':'')+(qi<L.length-1?'<a class="nx" href="#/java/livetest/'+L[qi+1].id+'"><small>nächste Frage →</small>'+esc(L[qi+1].titel)+'</a>':'')+'</div>';
  app.innerHTML=h;
  function check(show){
    var a=read(q,"lq"), g=grade(q,a);
    var nur=show&&g.pts<1;
    if(nur){a=null;g={pts:1,parts:(q.b||q.ans||q.lines||[]).map(function(){return true})}}
    document.getElementById("ltfb").innerHTML=feedback(q,a,g,nur);
    if(nur) return;
    if(g.pts===1){var ok=store("lt_ok")||{};ok[q.id]=1;store("lt_ok",ok)}
  }
  document.getElementById("ltchk").onclick=function(){check(false)};
  document.getElementById("ltsol").onclick=function(){check(true)};
  app.querySelectorAll(".ltin,.ltans").forEach(function(e){e.addEventListener("keydown",function(ev){if(ev.key==="Enter")check(false)})});
};
function pick(n,nur113){
  /* gemischt wie im Test: alle vier Typen, Rest zufällig */
  var by={luecke:[],zuordnung:[],ausgabe:[],gueltig:[]};F.forEach(function(q){if((!nur113||q.f113)&&by[q.typ])by[q.typ].push(q)});
  var out=[];Object.keys(by).forEach(function(t){by[t]=shuffle(by[t]);if(by[t].length)out.push(by[t].shift())});
  var rest=shuffle([].concat(by.luecke,by.zuordnung,by.ausgabe,by.gueltig));
  out=out.concat(rest.slice(0,Math.max(0,n-out.length)));
  var order={gueltig:0,ausgabe:1,zuordnung:2,luecke:3};
  return shuffle(out).sort(function(a,b){return order[a.typ]-order[b.typ]}).map(function(q){return q.id});
}
function ltStartIds(ids){
  var sec=ids.reduce(function(s,id){return s+qById(id).min*60},0);
  LT.s={ids:ids,i:0,ans:[],end:Date.now()+sec*1000,sec:sec};
  location.hash="#/java/livetest/test";
}
function ltStart(n,nur113){
  var ids=pick(n,nur113), sec=ids.reduce(function(s,id){return s+qById(id).min*60},0);
  LT.s={ids:ids,i:0,ans:[],end:Date.now()+sec*1000,sec:sec};
  location.hash="#/java/livetest/test";
}
function qById(id){for(var i=0;i<F.length;i++)if(F[i].id===id)return F[i]}
function fmtT(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
window.ltRun=function(){
  setAccent("java");
  var s=LT.s; if(!s){location.hash="#/java/livetest";return}
  if(s.i>=s.ids.length){location.hash="#/java/livetest/ergebnis";return}
  var q=qById(s.ids[s.i]), h=CR(["Testlauf"]);
  h+='<div class="ltbar"><span>Frage <b>'+(s.i+1)+'</b> von '+s.ids.length+'</span><span class="prtime" id="lttime"></span></div>';
  h+='<div class="task" style="white-space:normal"><p style="font-weight:700;margin:0 0 .2rem">'+q.min+' min</p>'+body(q,"lt")+'<div class="row"><button class="btn pr" id="ltnext">'+(s.i<s.ids.length-1?"Weiter →":"Abgeben")+'</button></div></div>';
  h+='<p class="ltwarn">ⓘ Du kannst nicht zur vorherigen Frage zurück.</p>';
  app.innerHTML=h;
  function save(){s.ans[s.i]=read(q,"lt");s.i++}
  document.getElementById("ltnext").onclick=function(){save();ltStop();ltRun();window.scrollTo(0,0)};
  var t=document.getElementById("lttime");
  function tick(){var left=(s.end-Date.now())/1000;t.textContent="⏱ "+fmtT(left);t.className="prtime"+(left<60?" low":"");if(left<=0){save();s.i=s.ids.length;ltStop();location.hash="#/java/livetest/ergebnis"}}
  tick(); ltStop(); LT.timer=setInterval(tick,1000);
};
window.ltResult=function(){
  setAccent("java");
  var s=LT.s; if(!s){location.hash="#/java/livetest";return}
  var G=s.ids.map(function(id,i){var q=qById(id);return {q:q,a:s.ans[i],g:grade(q,s.ans[i])}});
  var pts=G.reduce(function(x,r){return x+r.g.pts},0), pct=Math.round(pts/G.length*1000)/10;
  if(!s.saved){s.saved=1;var b=store("lt_best");if(b==null||pct>b)store("lt_best",pct);var ok=store("lt_ok")||{};G.forEach(function(r){if(r.g.pts===1)ok[r.q.id]=1});store("lt_ok",ok)}
  var note=pct>=87.5?"1 (Sehr gut)":pct>=75?"2 (Gut)":pct>=62.5?"3 (Befriedigend)":pct>=50?"4 (Genügend)":"5 (Nicht genügend)";
  var h=CR(["Ergebnis"]);
  h+='<div class="th"><span class="tag">Testlauf</span><h1>'+pct+' % · Note '+note+'</h1></div><p class="lead">'+(Math.round(pts*10)/10)+' von '+G.length+' Punkten. Teilpunkte bei Lückentext und Zuordnung pro richtiger Stelle. (Notengrenzen wie im Prüfungsmodus – nur zur Orientierung.)</p><div class="prlist">';
  G.forEach(function(r,i){
    var cls=r.g.pts===1?"ok":r.g.pts>0?"part":"bad";
    h+='<details class="prr '+cls+'"><summary><span class="tic"></span><span class="prt">'+(i+1)+'. '+esc(r.q.titel)+' <span class="mut sm">· '+TYP[r.q.typ]+'</span></span><b>'+Math.round(r.g.pts*100)+' %</b></summary><div class="prbody">'+body(r.q,"rs"+i,r.a).replace(/<(input|select|textarea)/g,'<$1 disabled')+feedback(r.q,r.a,r.g)+'<p class="sm"><a href="#/java/livetest/'+r.q.id+'">Diese Frage einzeln üben →</a></p></div></details>';
  });
  h+='</div><div class="row" style="margin-top:1.5rem"><a class="btn pr" href="#/java/livetest">Zurück zur Übersicht</a></div>';
  app.innerHTML=h;
};
})();
