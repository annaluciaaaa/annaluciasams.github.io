/* Livetest-Fragen im Stil der PS-Livetests (Fotos von Anna, 2026-12-01):
   luecke (Lückentext mit Eingabefeldern), zuordnung ($x-Stellen per Auswahl), ausgabe (Ausgabe eintippen), gueltig (gültiger Java-Code? True/False).
   Alle Lösungen, Ausgaben und True/False-Antworten mit Java 25 geprüft. Routen: #/java/livetest, #/java/livetest/<id>, /test, /ergebnis */
(function(){
var R=String.raw, F=[];
function lu(id,min,titel,text,code,b,e,main){F.push({id:id,typ:"luecke",min:min,titel:titel,text:text,code:code,b:b,e:e,main:main||""})}
function zu(id,min,titel,text,code,opts,ans,e){F.push({id:id,typ:"zuordnung",min:min,titel:titel,text:text,code:code,opts:opts,ans:ans,e:e})}
function au(id,min,titel,code,soll,e,voll){F.push({id:id,typ:"ausgabe",min:min,titel:titel,text:voll?"Welche Ausgabe erzeugt dieses Programm?":"Welche Ausgabe wird von diesem Programmfragment erzeugt?",code:code,soll:soll,e:e,voll:!!voll})}
function gu(id,code,ok,e){F.push({id:id,typ:"gueltig",min:1,titel:"Gültiger Java-Code?",text:"Ist das folgende Programmfragment gültiger Java-Code?",code:code,ok:ok,e:e})}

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

window.LTF={fragen:F};

/* ---------- Bewertung ---------- */
var TYP={luecke:"Lückentext",zuordnung:"Zuordnung",ausgabe:"Ausgabe",gueltig:"True / False"};
function norm(s){return String(s==null?"":s).replace(/\s+/g,"").replace(/;+$/,"")}
function fill(q,arr){var i=0;return q.code.replace(/__/g,function(){return arr[i++]})}
function runOut(src){try{var c=MJ.compile(src);if(c.errors.length)return null;var r=MJ.run(c,[],{maxSteps:200000});return r.error?null:r.stdout}catch(e){return null}}
function grade(q,a){
  if(q.typ==="luecke"){
    var parts=q.b.map(function(alts,i){var v=norm(a&&a[i]);return !!v&&alts.some(function(x){return norm(x)===v})});
    if(parts.indexOf(false)>=0&&window.MJ&&a&&a.every(function(v){return norm(v)})){
      var soll=runOut(fill(q,q.b.map(function(x){return x[0]}))+"\n"+q.main), ist=runOut(fill(q,a)+"\n"+q.main);
      if(soll!=null&&ist===soll) parts=parts.map(function(){return true});
    }
    return {pts:parts.filter(Boolean).length/parts.length,parts:parts};
  }
  if(q.typ==="zuordnung"){var p=q.ans.map(function(x,i){return !!a&&a[i]===x});return {pts:p.filter(Boolean).length/p.length,parts:p}}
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
    q.ans.forEach(function(x,j){h+='<label><span>$'+(j+1)+'</span><select id="'+pre+j+'"><option value="">Auswahl …</option>'+opts.map(function(o){return '<option'+(a&&a[j]===o?' selected':'')+'>'+esc(o)+'</option>'}).join("")+'</select></label>'});
    h+='</div>';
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
  if(q.typ==="ausgabe"){var e=document.getElementById(pre+"0");return e?e.value:""}
  var r=document.querySelector('input[name="'+pre+'"]:checked');return r?r.value==="true":null;
}
function feedback(q,a,g,nurLsg){
  var full=g.pts===1, h='<div class="fbx '+(nurLsg?"tip":full?"good":g.pts>0?"tip":"bad")+'"><b>'+(nurLsg?"Lösung":full?"✓ Richtig!":g.pts>0?"Teilweise richtig ("+Math.round(g.pts*100)+" %)":"✗ Leider falsch")+'</b>';
  if(q.typ==="luecke"){
    var i=0;
    h+='<p class="sm">Lösung'+(q.b.some(function(x){return x.length>1})?' (auch andere korrekte Varianten zählen)':'')+':</p><pre class="code">'+q.code.split("__").map(function(s,k,all){return hl(s)+(k<all.length-1?'<mark class="'+(g.parts[k]?"ok":"no")+'">'+esc(q.b[k][0])+'</mark>':"")}).join("")+'</pre>';
  } else if(q.typ==="zuordnung"){
    h+='<ul class="ltres">'+q.ans.map(function(x,j){return '<li class="'+(g.parts[j]?"ok":"no")+'">$'+(j+1)+': <code>'+esc(x)+'</code>'+(g.parts[j]?"":' <span class="mut">(deine Wahl: '+esc(a&&a[j]||"–")+')</span>')+'</li>'}).join("")+'</ul>';
  } else if(q.typ==="ausgabe"){
    h+='<p>Richtige Ausgabe: <code>'+esc(q.soll)+'</code>'+(full?"":' · deine Antwort: <code>'+esc(a||"–")+'</code>')+'</p>';
  } else h+='<p>Richtig ist <b>'+(q.ok?"True":"False")+'</b>.</p>';
  return h+'<p>'+fmt(q.e)+'</p></div>';
}
var CSS='.ltq{font-size:15.5px;line-height:1.6;margin:.2rem 0 .6rem}.ltin{font:inherit;font-size:13px;padding:1px 5px;border:1px solid var(--accent);border-radius:5px;background:var(--card);color:var(--ink);min-width:3ch}'+
'.ltans{font:inherit;font-family:ui-monospace,Menlo,monospace;font-size:15px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);width:min(320px,100%)}'+
'.ltd{color:var(--accent);background:var(--accent-bg);border-radius:4px;padding:0 3px}.ltz{display:grid;gap:8px;margin:0 0 1rem}.ltz label{display:flex;gap:12px;align-items:center}.ltz span{font-weight:600;width:2.2em}'+
'.ltz select{font:inherit;font-family:ui-monospace,Menlo,monospace;font-size:14px;padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);min-width:min(240px,70vw)}'+
'.lttf{display:grid;gap:8px;margin:0 0 1rem}.lttf label{display:flex;gap:10px;align-items:center;padding:.6rem .9rem;border:1px solid var(--line);border-radius:10px;background:var(--card);cursor:pointer}'+
'mark.ok{background:var(--ok-bg);color:var(--ok);border-radius:4px;padding:0 3px;font-weight:600}mark.no{background:var(--bad-bg);color:var(--bad);border-radius:4px;padding:0 3px;font-weight:600}'+
'.ltres{margin:.3rem 0 .5rem 1.2rem}.ltres li.ok{color:var(--ok)}.ltres li.no{color:var(--bad)}.ltmeta{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:.2rem 0 .8rem}'+
'.ltbar{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:.6rem 1rem;margin-bottom:1rem}'+
'.ltwarn{font-size:13px;color:var(--muted);margin-top:1rem}';
var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);

/* ---------- Seiten ---------- */
var CR=function(x){return crumbs([[FACH.java.name,"#/java"],["Livetest-Fragen","#/java/livetest"]].concat(x?[[x]]:[]))};
window.ltStop=function(){if(LT.timer){clearInterval(LT.timer);LT.timer=null}};
var LT={};
window.ltHome=function(){
  setAccent("java");
  var ok=store("lt_ok")||{}, best=store("lt_best"), h=CR();
  h+='<div class="th"><span class="tag">Java</span><h1>Livetest-Fragen</h1></div>';
  h+='<p class="lead">Fragen im Stil der PS-Livetests: Lücken im Code füllen, $x-Stellen zuordnen, Ausgabe vorhersagen und „gültiger Java-Code?“. Jede Frage hat eine Zeitangabe wie im Test.</p>';
  h+='<div class="fbx tip"><b>Testlauf wie im Livetest</b><p>Zufällige Fragen, eine pro Seite, <b>kein Zurück</b>, Gesamtzeit aus den Minutenangaben. Am Ende Punkte, Note und alle Lösungen.'+(best!=null?' Bestes Ergebnis bisher: '+best+' %.':'')+'</p><div class="row" style="margin-top:.6rem">'+[6,10,15].map(function(n,i){return '<button class="btn'+(i===1?" pr":"")+'" data-n="'+n+'">'+n+' Fragen</button>'}).join("")+'</div></div>';
  ["luecke","zuordnung","ausgabe","gueltig"].forEach(function(t){
    var L=F.filter(function(q){return q.typ===t});
    h+='<h2 class="sec">'+TYP[t]+' <span class="mut sm">'+L.length+' Fragen</span></h2><div class="topics">';
    L.forEach(function(q){var k=F.indexOf(q)+1;h+='<a class="topic" href="#/java/livetest/'+q.id+'"><span class="num'+(ok[q.id]?' ok':'')+'">'+(ok[q.id]?'✓':k)+'</span><div><h3>'+esc(q.titel)+'</h3><p class="meta">'+q.min+' min'+(t==="gueltig"?' · '+esc(q.code.split("\n")[0]):'')+'</p></div></a>'});
    h+='</div>';
  });
  app.innerHTML=h;
  app.querySelectorAll("[data-n]").forEach(function(b){b.onclick=function(){ltStart(+b.dataset.n)}});
};
window.ltShow=function(id){
  setAccent("java");
  var qi=-1;F.forEach(function(q,i){if(q.id===id)qi=i});
  if(qi<0){location.hash="#/java/livetest";return}
  var q=F[qi], h=CR(q.titel);
  h+='<div class="ltmeta"><span class="stat">'+TYP[q.typ]+'</span><span class="stat">'+q.min+' min</span><span class="mut sm">Frage '+(qi+1)+' von '+F.length+'</span></div>';
  h+='<div class="task" style="white-space:normal">'+body(q,"lq")+'<div class="row"><button class="btn pr" id="ltchk">Prüfen</button><button class="btn" id="ltsol">Lösung zeigen</button></div></div><div id="ltfb"></div>';
  h+='<div class="pn">'+(qi>0?'<a href="#/java/livetest/'+F[qi-1].id+'"><small>← vorherige Frage</small>'+esc(F[qi-1].titel)+'</a>':'')+(qi<F.length-1?'<a class="nx" href="#/java/livetest/'+F[qi+1].id+'"><small>nächste Frage →</small>'+esc(F[qi+1].titel)+'</a>':'')+'</div>';
  app.innerHTML=h;
  function check(show){
    var a=read(q,"lq"), g=grade(q,a);
    var nur=show&&g.pts<1;
    if(nur){a=null;g={pts:1,parts:(q.b||q.ans||[]).map(function(){return true})}}
    document.getElementById("ltfb").innerHTML=feedback(q,a,g,nur);
    if(nur) return;
    if(g.pts===1){var ok=store("lt_ok")||{};ok[q.id]=1;store("lt_ok",ok)}
  }
  document.getElementById("ltchk").onclick=function(){check(false)};
  document.getElementById("ltsol").onclick=function(){check(true)};
  app.querySelectorAll(".ltin,.ltans").forEach(function(e){e.addEventListener("keydown",function(ev){if(ev.key==="Enter")check(false)})});
};
function pick(n){
  /* gemischt wie im Test: alle vier Typen, Rest zufällig */
  var by={};F.forEach(function(q){(by[q.typ]=by[q.typ]||[]).push(q)});
  var out=[];Object.keys(by).forEach(function(t){by[t]=shuffle(by[t]);out.push(by[t].shift())});
  var rest=shuffle([].concat(by.luecke,by.zuordnung,by.ausgabe,by.gueltig));
  out=out.concat(rest.slice(0,Math.max(0,n-out.length)));
  var order={gueltig:0,ausgabe:1,zuordnung:2,luecke:3};
  return shuffle(out).sort(function(a,b){return order[a.typ]-order[b.typ]}).map(function(q){return q.id});
}
function ltStart(n){
  var ids=pick(n), sec=ids.reduce(function(s,id){return s+qById(id).min*60},0);
  LT.s={ids:ids,i:0,ans:[],end:Date.now()+sec*1000,sec:sec};
  location.hash="#/java/livetest/test";
}
function qById(id){for(var i=0;i<F.length;i++)if(F[i].id===id)return F[i]}
function fmtT(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
window.ltRun=function(){
  setAccent("java");
  var s=LT.s; if(!s){location.hash="#/java/livetest";return}
  if(s.i>=s.ids.length){location.hash="#/java/livetest/ergebnis";return}
  var q=qById(s.ids[s.i]), h=CR("Testlauf");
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
  var h=CR("Ergebnis");
  h+='<div class="th"><span class="tag">Testlauf</span><h1>'+pct+' % · Note '+note+'</h1></div><p class="lead">'+(Math.round(pts*10)/10)+' von '+G.length+' Punkten. Teilpunkte bei Lückentext und Zuordnung pro richtiger Stelle. (Notengrenzen wie im Prüfungsmodus – nur zur Orientierung.)</p><div class="prlist">';
  G.forEach(function(r,i){
    var cls=r.g.pts===1?"ok":r.g.pts>0?"part":"bad";
    h+='<details class="prr '+cls+'"><summary><span class="tic"></span><span class="prt">'+(i+1)+'. '+esc(r.q.titel)+' <span class="mut sm">· '+TYP[r.q.typ]+'</span></span><b>'+Math.round(r.g.pts*100)+' %</b></summary><div class="prbody">'+body(r.q,"rs"+i,r.a).replace(/<(input|select)/g,'<$1 disabled')+feedback(r.q,r.a,r.g)+'<p class="sm"><a href="#/java/livetest/'+r.q.id+'">Diese Frage einzeln üben →</a></p></div></details>';
  });
  h+='</div><div class="row" style="margin-top:1.5rem"><a class="btn pr" href="#/java/livetest">Zurück zur Übersicht</a></div>';
  app.innerHTML=h;
};
})();
