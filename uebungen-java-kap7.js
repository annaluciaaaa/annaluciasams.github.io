/* Trainer + Schritt für Schritt zu den neuen Folien S. 113–133 (binäre Suche, Overflow, Kap. 7 Klassen/Methoden)
   und die Original-VO-Programme aus Vorlesung/Kap06 + Kap07. Mit Java 25 geprüft. Wird nach uebungen-java-kap56.js geladen. */
(function(){
if(!window.UEBUNG) return;
var R=String.raw,X=[];
function A(){return Array.prototype.map.call(arguments,function(t){return {set:t}})}
function I(){return Array.prototype.map.call(arguments,function(t){return {in:t}})}
function k(o){o.gruppe="k7";X.push(o)}
function vor(id,t,ku,code,erkl,tipp){k({id:"k"+id,typ:"vorhersage",titel:t,kurz:ku,code:code,erkl:erkl,tipp:tipp,tests:[{}],aufgabe:"Was gibt dieses Programm aus? Schreib die Ausgabe genau so auf, wie sie in der Konsole erscheinen würde – jede Ausgabezeile in eine eigene Zeile."})}
var ACC0="class Account {\n  double balance;\n  String name;\n\n  \n}";
/* binäre Suche */
k({id:"k7_binsuche",titel:"Binäre Suche als Methode",kurz:"links, rechts, mitte",aufgabe:"`int binSuche(int[] werte, int gesucht)` – werte ist aufsteigend sortiert. Gib die Position von gesucht zurück, sonst -1. Binär suchen, nicht linear!",
start:"int binSuche(int[] werte, int gesucht) {\n  \n}",nach:"void main() {\n  int[] a = {{a}};\n  IO.println(binSuche(a, {g}));\n}",
tests:A({a:"3, 4, 5, 8, 11, 14, 15, 18",g:"11"},{a:"3, 4, 5, 8, 11, 14, 15, 18",g:"3"},{a:"3, 4, 5, 8, 11, 14, 15, 18",g:"18"},{a:"3, 4, 5, 8, 11, 14, 15, 18",g:"7"},{a:"6",g:"6"},{a:"",g:"1"}),
loesung:R`int binSuche(int[] werte, int gesucht) {
  int links = 0;
  int rechts = werte.length - 1;
  while (links <= rechts) {
    int mitte = (links + rechts) / 2;
    if (gesucht < werte[mitte]) {
      rechts = mitte - 1;
    } else if (gesucht > werte[mitte]) {
      links = mitte + 1;
    } else {
      return mitte;
    }
  }
  return -1;
}`,tipp:"while (links <= rechts) – mit < würde ein einzelnes Element nicht geprüft. mitte = (links + rechts) / 2.",muss:[[/\/\s*2/,"Berechne die Mitte mit (links + rechts) / 2."]]});
k({id:"k7_schritte",titel:"Suchschritte zählen",kurz:"Wie BinaereSuche.java",aufgabe:"`int schritte(int[] werte, int gesucht)` – wie viele Durchläufe braucht die binäre Suche (wie im VO-Programm: bei Treffer endet die Schleife, gezählt wird jeder Durchlauf)?",
start:"int schritte(int[] werte, int gesucht) {\n  \n}",nach:"void main() {\n  int[] a = {{a}};\n  IO.println(schritte(a, {g}));\n}",
tests:A({a:"3, 4, 5, 8, 11, 14, 15, 18",g:"8"},{a:"3, 4, 5, 8, 11, 14, 15, 18",g:"11"},{a:"3, 4, 5, 8, 11, 14, 15, 18",g:"18"},{a:"3, 4, 5, 8, 11, 14, 15, 18",g:"1"},{a:"",g:"1"}),
loesung:R`int schritte(int[] werte, int gesucht) {
  int links = 0;
  int rechts = werte.length - 1;
  int anz = 0;
  while (links <= rechts) {
    int mitte = (links + rechts) / 2;
    if (gesucht < werte[mitte]) {
      rechts = mitte - 1;
    } else if (gesucht > werte[mitte]) {
      links = mitte + 1;
    } else {
      links = rechts + 1;
    }
    anz++;
  }
  return anz;
}`,tipp:"Zähler am Ende jedes Durchlaufs erhöhen. Bei Treffer links = rechts + 1, dann endet die Schleife."});
k({id:"k7_fehler_bin",titel:"Fehler finden · binäre Suche",kurz:"off-by-one und Co.",aufgabe:"Das Programm liest eine Zahl ein und sucht sie binär. Ausgabe: `gefunden an Position …` oder `nicht gefunden`.\n**Im Code stecken 3 Fehler.**",tests:I(["11"],["3"],["18"],["7"],["20"]),
start:R`void main() {
  int[] werte = {3, 4, 5, 8, 11, 14, 15, 18};
  int gesucht = Integer.parseInt(IO.readln());
  int links = 0, rechts = werte.length;
  int mitte = 0;
  boolean gefunden = false;
  while (links < rechts && !gefunden) {
    mitte = (links + rechts) / 2;
    if (gesucht < werte[mitte])
      rechts = mitte - 1;
    else if (gesucht > werte[mitte])
      links = mitte;
    else
      gefunden = true;
  }
  if (gefunden)
    IO.println("gefunden an Position " + mitte);
  else
    IO.println("nicht gefunden");
}`,loesung:R`void main() {
  int[] werte = {3, 4, 5, 8, 11, 14, 15, 18};
  int gesucht = Integer.parseInt(IO.readln());
  int links = 0, rechts = werte.length - 1;
  int mitte = 0;
  boolean gefunden = false;
  while (links <= rechts && !gefunden) {
    mitte = (links + rechts) / 2;
    if (gesucht < werte[mitte])
      rechts = mitte - 1;
    else if (gesucht > werte[mitte])
      links = mitte + 1;
    else
      gefunden = true;
  }
  if (gefunden)
    IO.println("gefunden an Position " + mitte);
  else
    IO.println("nicht gefunden");
}`,tipp:"1) rechts beginnt bei werte.length - 1. 2) Die Bedingung braucht <= (Folie 116). 3) links = mitte + 1, sonst kann sich der Bereich nicht verkleinern."});
vor("7_v_overflow","Vorhersage · Overflow & Division durch 0","Folie 117",R`void main() {
  int i = Integer.MAX_VALUE;
  i++;
  IO.println(i == Integer.MIN_VALUE);
  byte b = 127;
  b++;
  IO.println(b);
  double d = 5.0 / 0;
  IO.println(d);
  IO.println(-d);
  IO.println(0.0 / 0);
  IO.println(5 / 2 + " " + 5 % 0.0);
}`,"int läuft über und macht beim kleinsten Wert weiter: **true**. byte genauso: 127 + 1 → **-128**. double: **Infinity**, **-Infinity**, 0.0 / 0 ist **NaN**. 5 / 2 ist ganzzahlig 2, 5 % 0.0 ist bei double ebenfalls NaN: **2 NaN**.","Ganzzahlig: wrap around. Gleitkomma: Infinity bzw. NaN, kein Laufzeitfehler.");
/* Kap 7 */
k({id:"k7_fraction",titel:"Klasse Fraction",kurz:"Klasse, new, Dot-Notation",aufgabe:"Schreib eine Klasse `Fraction` mit den Instanzvariablen `num` (Zähler) und `den` (Nenner), beide int.\nIm main: zwei Zahlen einlesen, ein Fraction-Objekt erzeugen, die Werte hineinschreiben und `num/den` ausgeben, z. B. `3/4`.",
start:"class Fraction {\n  \n}\n\nvoid main() {\n  \n}",tests:I(["3","4"],["-1","2"],["0","5"]),
loesung:R`class Fraction {
  int num;
  int den;
}

void main() {
  Fraction x = new Fraction();
  x.num = Integer.parseInt(IO.readln());
  x.den = Integer.parseInt(IO.readln());
  IO.println(x.num + "/" + x.den);
}`,tipp:"Erst mit new ein Objekt erzeugen, dann x.num = …",muss:[[/new\s+Fraction\s*\(/,"Erzeuge ein Objekt mit new Fraction()."],[/\.\s*num\b/,"Greif mit der Dot-Notation auf num zu."]]});
k({id:"k7_date",titel:"Date mit Methode",kurz:"Methode mit Rückgabewert",aufgabe:"Ergänze in `Date` die Methode `String text()`, die das Datum wie in DateDemo liefert: `1.Februar 2015`.",
start:"class Date {\n  int day;\n  String month;\n  int year;\n\n  \n}",nach:"void main() {\n  Date d = new Date();\n  d.day = {t};\n  d.month = \"{m}\";\n  d.year = {j};\n  IO.println(d.text());\n}",
tests:A({t:"1",m:"Februar",j:"2015"},{t:"24",m:"Dezember",j:"2026"}),
loesung:"class Date {\n  int day;\n  String month;\n  int year;\n\n  String text() {\n    return day + \".\" + month + \" \" + year;\n  }\n}",tipp:"In der Methode greifst du direkt auf day, month, year zu – ohne Punkt."});
k({id:"k7_account",titel:"Account: deposit & getBalance",kurz:"Folie 125–127",aufgabe:"Ergänze in `Account`:\n`void deposit(double amount)` – bei amount >= 0 aufbuchen, sonst `Einzahlung unmoeglich` ausgeben.\n`double getBalance()` – liefert den Kontostand.",
start:ACC0,nach:"void main() {\n  Account k = new Account();\n  k.deposit({a});\n  k.deposit({b});\n  IO.println(k.getBalance());\n}",
tests:A({a:"100",b:"5.5"},{a:"20",b:"-3"},{a:"-1",b:"-2"}),
loesung:R`class Account {
  double balance;
  String name;

  void deposit(double amount) {
    if (amount >= 0) {
      balance = balance + amount;
    } else {
      IO.println("Einzahlung unmoeglich");
    }
  }

  double getBalance() {
    return balance;
  }
}`,tipp:"getBalance braucht double statt void und return balance;"});
k({id:"k7_withdraw",titel:"Account: withdraw mit return;",kurz:"Vorzeitig beenden",aufgabe:"Ergänze `void withdraw(double amount)`: Ist amount größer als balance, `Abhebung unmoeglich` ausgeben und mit **return;** aufhören. Sonst abbuchen und `Neuer Stand: …` ausgeben. Ohne else.",
start:ACC0,nach:"void main() {\n  Account k = new Account();\n  k.balance = {s};\n  k.withdraw({a});\n  IO.println(k.balance);\n}",
tests:A({s:"50",a:"20"},{s:"50",a:"80"},{s:"10",a:"10"}),
loesung:R`class Account {
  double balance;
  String name;

  void withdraw(double amount) {
    if (amount > balance) {
      IO.println("Abhebung unmoeglich");
      return;
    }
    balance = balance - amount;
    IO.println("Neuer Stand: " + balance);
  }
}`,tipp:"return; in einer void-Methode springt sofort zurück zum Aufrufer.",muss:[[/return\s*;/,"Benutze return;"]],verboten:[[/\belse\b/,"Bitte ohne else."]]});
k({id:"k7_zwei",titel:"Zwei Konten, ein Zeiger",kurz:"Objekte und Zuweisung",aufgabe:"Lies zwei Beträge ein. Erzeuge Konto `a` und zahle den ersten Betrag ein. Lass `b` auf **dasselbe** Konto zeigen und zahle darüber den zweiten ein. Erzeuge dann ein **neues** Konto `c` mit 1.0.\nAusgabe: `a: …`, `b: …`, `c: …` (je eine Zeile, mit getBalance).",
start:R`class Account {
  double balance;

  void deposit(double amount) {
    balance = balance + amount;
  }

  double getBalance() {
    return balance;
  }
}

void main() {

}`,tests:I(["10","5"],["0","2.5"]),
loesung:R`class Account {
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
  a.deposit(Double.parseDouble(IO.readln()));
  Account b = a;
  b.deposit(Double.parseDouble(IO.readln()));
  Account c = new Account();
  c.deposit(1.0);
  IO.println("a: " + a.getBalance());
  IO.println("b: " + b.getBalance());
  IO.println("c: " + c.getBalance());
}`,tipp:"b = a; erzeugt kein neues Konto. Nur new tut das.",muss:[[/\bb\s*=\s*a\s*;/,"b soll mit b = a; auf dasselbe Konto zeigen."]]});
k({id:"k7_max",titel:"max mit zwei returns",kurz:"Folie 132",aufgabe:"`int max3(int x, int y, int z)` – größter der drei Werte. Benutze eine Hilfsmethode `int max(int x, int y)` mit zwei return-Anweisungen.",
start:"int max(int x, int y) {\n  \n}\n\nint max3(int x, int y, int z) {\n  \n}",nach:"void main() {\n  IO.println(max3({a}, {b}, {c}));\n}",
tests:A({a:"3",b:"9",c:"4"},{a:"-1",b:"-7",c:"-3"},{a:"5",b:"5",c:"5"},{a:"1",b:"2",c:"8"}),
loesung:"int max(int x, int y) {\n  if (x > y)\n    return x;\n  else\n    return y;\n}\n\nint max3(int x, int y, int z) {\n  return max(max(x, y), z);\n}",tipp:"Ein Aufruf mit Rückgabewert kann selbst Parameter sein: max(max(x, y), z).",muss:[[/max\s*\([^)]*max\s*\(|max\s*\(\s*max/,"Ruf max in max3 auf."]]});
k({id:"k7_fehler_obj",titel:"Fehler finden · Klassen",kurz:"new, return, Zuweisung",aufgabe:"Ein Konto wird erzeugt, zwei Beträge werden eingelesen und eingezahlt, dann wird der Stand ausgegeben.\n**Im Code stecken 3 Fehler.**",tests:I(["10","5"],["2.5","0"]),
start:R`class Account {
  double balance;

  void deposit(double amount) {
    balance = amount;
  }

  void getBalance() {
    return balance;
  }
}

void main() {
  Account k;
  k.deposit(Double.parseDouble(IO.readln()));
  k.deposit(Double.parseDouble(IO.readln()));
  IO.println(k.getBalance());
}`,loesung:R`class Account {
  double balance;

  void deposit(double amount) {
    balance = balance + amount;
  }

  double getBalance() {
    return balance;
  }
}

void main() {
  Account k = new Account();
  k.deposit(Double.parseDouble(IO.readln()));
  k.deposit(Double.parseDouble(IO.readln()));
  IO.println(k.getBalance());
}`,tipp:"1) Account k; erzeugt kein Objekt. 2) Wer einen Wert liefert, braucht einen Rückgabetyp statt void. 3) deposit soll addieren, nicht überschreiben."});
vor("7_v_date","Vorhersage · DateDemo","Standardwerte und Zeiger",R`class Date {
  int day;
  String month;
  int year;
}

void main() {
  Date today = new Date();
  Date anyDay;
  IO.println(today.day + "." + today.month + " " + today.year);
  today.day = 1;
  today.month = "Februar";
  anyDay = today;
  anyDay.month = "Mai";
  anyDay.day++;
  IO.println(today.day + "." + today.month);
  anyDay = new Date();
  anyDay.month = "Juni";
  IO.println(today.month + " " + anyDay.month + " " + anyDay.day);
}`,"Neue Objekte: 0, null, 0 → **0.null 0**. anyDay = today: dasselbe Objekt, also **2.Mai**. Danach zeigt anyDay auf ein neues Objekt: today bleibt bei Mai, das neue hat day 0: **Mai Juni 0**.","Kästchen für Objekte, Pfeile für Variablen.");
vor("7_v_methoden","Vorhersage · Methodenaufrufe","Reihenfolge und return",R`class Zaehler {
  int stand;

  void plus(int n) {
    if (n <= 0) {
      IO.println("ignoriert");
      return;
    }
    stand = stand + n;
  }

  int doppelt() {
    return stand * 2;
  }
}

void main() {
  Zaehler z = new Zaehler();
  z.plus(3);
  z.plus(-1);
  IO.println(z.doppelt());
  z.plus(z.doppelt());
  IO.println(z.stand + " " + z.doppelt());
}`,"plus(3): stand 3. plus(-1): **ignoriert**. doppelt() → **6**. plus(6): stand 9, doppelt 18: **9 18**.","Ein Aufruf mit Rückgabewert darf als aktueller Parameter stehen.");
Array.prototype.push.apply(UEBUNG.aufgaben,X);
var G=UEBUNG.gruppen, at=G.length;
G.forEach(function(g,i){if(g[0]==="k6")at=i+1});
G.splice(at,0,["k7","VO Kap. 6 Ende + 7 · Binäre Suche & Klassen","Binäre Suche, Overflow, Klassen, Objekte, Methoden, return (Folien S. 113–133)"]);
var r={}; G.forEach(function(g,i){r[g[0]]=i}); UEBUNG.aufgaben.sort(function(a,b){return r[a.gruppe]-r[b.gruppe]});
if(!window.ABLAUF) return;
/* Original-Programme der VO (Vorlesung/Kap06, Kap07) */
function vo(g,id,name,kurz,intro,tipp,inp,code){ABLAUF.progs.push({id:id,gruppe:g,name:name,kurz:kurz,intro:intro,tipp:tipp,inputs:inp||[],code:code})}
vo("k6","vo_foreach","ForEachDemo.java","Kap. 6 · VO-Programm: for-each (Folie 109)","Das Original aus der Vorlesung: dasselbe Array einmal klassisch, einmal mit for-each – und ein Versuch, mit for-each zu schreiben.","Beim Schreibversuch ändert sich nur el, nie das Array.",[],R`void main(){
  int[] a = {0, 2, 4, 6, 8};

  //klassische for-Schleife
  IO.print("for klassisch: ");
  for(int i = 0; i < a.length; i++)
    IO.print(a[i] + "  ");
  IO.println();

  //for-each-Schleife
  IO.print("for-each:      ");
  for(int el: a)
    IO.print(el + "  ");
  IO.println();

  //for-each schreibend - keine Aenderung der Elementwerte!
  for(int el: a)
    el = el + 1;

  IO.print("nach Schreibeversuch: ");
  for(int el: a)
    IO.print(el + "  ");
  IO.println();
}`);
vo("k6","vo_zweidim","ZweiDimArray.java","Kap. 6 · VO-Programm: 2D-Array (Folie 107–108)","Das Original: eine 3×4-Matrix, jedes Element bekommt Zeile + Spalte, danach Ausgabe Zeile für Zeile.","IO.println() steht nach der inneren Schleife – also einmal pro Zeile.",[],R`void main(){
  int z = 3;     //Anzahl Zeilen
  int s = 4;     //Anzahl Spalten
  int[][] a = new int[z][s];

  for (int zeile = 0; zeile < a.length; zeile++)
    for (int spalte = 0; spalte < a[zeile].length; spalte++)
      a[zeile][spalte] = zeile + spalte;

  //Ausgabe der Matrix
  for (int zeile = 0; zeile < a.length; zeile++){
    for (int spalte = 0; spalte < a[zeile].length; spalte++)
      IO.print(a[zeile][spalte] + " ");
    IO.println();
  }
}`);
vo("k6","vo_temperatur","Temperatur.java","Kap. 6 · VO-Programm: Wochentemperaturen (Folie 97)","Das Original: 7 Werte speichern, Durchschnitt bilden, dann zählen, wie viele darüber/darunter liegen. Ohne Array ginge der zweite Teil nicht.","Das else-if gehört zum if in der Schleife – genau gleiche Werte zählen nirgends.",[{l:"Tag 1",d:"18"},{l:"Tag 2",d:"21.5"},{l:"Tag 3",d:"20"},{l:"Tag 4",d:"17"},{l:"Tag 5",d:"23"},{l:"Tag 6",d:"20"},{l:"Tag 7",d:"20.5"}],R`void main(){
  double[] temp = new double[7];
  double tempDurchschnitt = 0;

  IO.println("Wochenwetter - 7 Temperaturwerte eingeben");
  for (int i = 0; i < 7; i++){
    temp[i] = Double.parseDouble(IO.readln());
    tempDurchschnitt = tempDurchschnitt + temp[i];
  }

  tempDurchschnitt = tempDurchschnitt / 7;

  IO.println();
  IO.println(" Durchnittstemperatur: " + tempDurchschnitt);

  //wieviele Werte sind ueber bzw. unter dem Durchschnitt
  int ueber = 0, unter = 0;
  for (int i = 0; i < 7; i++)
    if (temp[i] > tempDurchschnitt)
      ueber++;
    else if (temp[i] < tempDurchschnitt)
      unter++;

  IO.println(" Anzahl ueber Durchschnitt: " + ueber);
  IO.println(" Anzahl unter Durchschnitt: " + unter);
  IO.println(" Anzahl genau im Durchschnitt: " + (7 - (ueber + unter)));
}`);
vo("k6","vo_tagearray","TageProMonatArray.java","Kap. 6 · VO-Programm: Tage pro Monat mit Array","Das Original: statt switch (Kap. 4) eine Tabelle. Vorne steht eine 0, damit der Monat direkt als Index passt.","Probier auch 13 – dann greift das if und es gibt keinen Arrayzugriff.",[{l:"Monat",d:"2"}],R`void main(){
  int monat, tage;
  int[] tageProMonat = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30,
                        31, 30, 31};

  IO.println("Monat als Zahl (1-12) eingeben:");
  monat = Integer.parseInt(IO.readln());

  if (monat >= 1 && monat <= 12)
    IO.println("Anzahl der Tage: " + tageProMonat[monat]);
  else
    IO.println(" Monat ungueltig!");
}`);
vo("k6","vo_minsort","MinSort.java","Kap. 6 · VO-Programm: MinSort mit Methoden (Folie 110–111)","Das Original: Zufallswerte, Sortieren in der Methode minSort, die nebenbei die Vergleiche zählt. Weil arr ein Zeiger auf werte ist, ist danach werte sortiert.","Bei n Elementen sind es n·(n-1)/2 Vergleiche – bei 6 also 15.",[{l:"Anzahl Elemente",d:"6"}],R`void main() {
  int[] werte;
  int anzWerte;

  IO.println("Anzahl der zu sortierenden Elemente");
  anzWerte = Integer.parseInt(IO.readln());
  werte = new int[anzWerte];

  //Belegung mit Zufallswerten
  zufaelligeWerte(werte);

  //sortieren (und dafuer notwendige Vergleiche zaehlen)
  int vergleiche = minSort(werte);

  IO.println("Ergebnis:");
  druckeBis(werte, 10);
  IO.println(" ...");
  IO.println("Anzahl Werte = " + werte.length +
             ", Anzahl Vergleiche = " + vergleiche);
}

//Sortierung mittels Minimumsuche, Anzahl der Vergleiche retournieren
int minSort (int[] arr){
  int minAktuell, hilf;
  int anzVergleiche = 0;
  for (int i = 0; i < arr.length - 1; i++){
    minAktuell = i;   //Position des aktuellen Minimums
    //finde Position des Minimums
    for (int j = i+1; j < arr.length; j++){
      if (arr[j] < arr[minAktuell])
        minAktuell = j;
      anzVergleiche++;
    }
    hilf = arr[minAktuell];  //tausche Minimum mit Position i
    arr[minAktuell] = arr[i];
    arr[i] = hilf;
  }
  return anzVergleiche;
}

//Belegung mit Zufallswerten
void zufaelligeWerte (int[] arr){
  for (int i = 0; i < arr.length; i++)
    arr[i] = ((int)(Math.random()*100000));
}

//Ausgabe einer maximalen Elementanzahl - bis
void druckeBis (int[] arr, int bis){
  for (int i = 0; i < bis && i < arr.length; i++)
    IO.print(arr[i] + ", ");
}`);
vo("k6","vo_binsuche","BinaereSuche.java","Kap. 6 · VO-Programm: binäre Suche (Folie 113–114)","Das VO-Programm, leicht angepasst: statt Zufallszahlen (und Sortieren) das sortierte Array von Folie 114, damit du gezielt suchen kannst. Die Such-Schleife ist unverändert.","Achte auf links, rechts und mitte: Der Bereich halbiert sich jedes Mal. Bei 11 sind es 3 Schritte.",[{l:"Zu suchender Wert",d:"11"},{l:"weitere Suche (j/n)",d:"j"},{l:"Zu suchender Wert",d:"7"},{l:"weitere Suche (j/n)",d:"n"}],R`void main() {
  int[] werte = {3, 4, 5, 5, 8, 11, 14, 15, 15, 18};

  for (int i = 0; i < werte.length; i++)
    IO.print(" " + werte[i]);
  IO.println();

  //wiederholtes Suchen
  char nochmal;
  do {
    //zu suchenden Wert eingeben
    int gesucht;
    IO.println("Zu suchender Wert: ");
    gesucht = Integer.parseInt(IO.readln());

    //binaere Suche
    int links = 0, rechts = werte.length - 1; //Grenzen des Suchbereichs
    int mitte = 0;
    int anzSchritte = 0;       //fuer Report
    while (links <= rechts){
      mitte = (links + rechts) / 2;
      if (gesucht < werte[mitte])
        rechts = mitte - 1;   //suche Wert in linker Haelfte
      else if (gesucht > werte[mitte])
        links = mitte + 1;    //suche Wert in rechter Haelfte
      else
        links = rechts + 1;   //gefunden; Schleife ist zu beenden

      anzSchritte++;
    }

    IO.print(" Suche nach Wert " + gesucht + ": ");
    if (gesucht == werte[mitte]){
      IO.println("erfolgreich - gefunden an Position " + mitte);
      IO.println("  Kontrollausgabe von werte[" + mitte + "]: " + werte[mitte]);
    }
    else
      IO.println("nicht erfolgreich");

    //Report
    IO.println(" Anzahl der Suchschritte: " + anzSchritte);

    IO.println("weitere Suche (j/n)?");
    nochmal = IO.readln().trim().charAt(0);
  } while(nochmal == 'j' || nochmal == 'J');
}`);
vo("k7","vo_datedemo","DateDemo.java","Kap. 7 · VO-Programm: Klasse Date (Folie 120–123)","Das Original: eine Klasse mit drei Instanzvariablen. Erst ist nur deklariert, dann erzeugt new ein Objekt, dann werden Werte gesetzt – und anyDay = today kopiert nur den Zeiger.","Nach anyDay.month = \"Mai\" sieht auch today den Mai: Es gibt nur ein Objekt.",[],R`class Date {
  int day;
  String month;
  int year;
}

void main (){
  Date today, anyDay;    //nur Deklaration!

  today = new Date();   //Objekt erzeugen

  IO.println("Datum today: " + today.day + "." +
             today.month + " " + today.year);

  today.day = 1;      //Werte von Instanzvariablen setzen
  today.month = "Februar";
  today.year = 2015;

  IO.println("Datum today: " + today.day + "." +
             today.month + " " + today.year);

  anyDay = today;
  anyDay.month = "Mai";  //neuer Wert fuer Instanzvar.

  IO.println("Datum today: " + today.day + "." +
             today.month + " " + today.year);
}`);
vo("k7","k7_account","AccountDemo.java","Kap. 7 · Methoden deposit und getBalance (Folie 125–131)","Eigenes Programm nach den Folien: Methodenaufrufe über ein Objekt. Verfolge, wie der Ablauf in deposit springt und danach zurückkommt.","Der negative Betrag landet im else-Zweig – balance bleibt gleich.",[{l:"Betrag",d:"50"}],R`class Account {
  double balance;
  String name;

  void deposit(double amount) {
    if (amount >= 0)
      balance = balance + amount;
    else
      IO.println("Einzahlung unmoeglich");
  }

  double getBalance() {
    return balance;
  }
}

void main() {
  Account myAccount = new Account();
  myAccount.name = "Giro";
  double howmuch = Double.parseDouble(IO.readln());
  myAccount.deposit(howmuch);
  myAccount.deposit(-10);
  double now = myAccount.getBalance();
  IO.println(myAccount.name + ": " + now);
}`);
var g2=ABLAUF.gruppen, at2=g2.length;
g2.forEach(function(g,j){if(g[0]==="k6")at2=j+1});
g2.splice(at2,0,["k7","VO Kap. 7","Klassen, Objekte, Methoden"]);
for(var j=0;j<g2.length;j++) if(g2[j][0]==="k6") g2[j][2]="Arrays: Zeiger, Suche, 2D, for-each, MinSort, binäre Suche + VO-Originale";
var rg={}; g2.forEach(function(g,j){rg[g[0]]=j}); ABLAUF.progs.sort(function(a,b){return rg[a.gruppe]-rg[b.gruppe]});
})();
