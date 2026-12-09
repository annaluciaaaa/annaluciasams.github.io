/* Neue Folien S. 113–133: binäre Suche, typische Schleifenfehler, Overflow (Kap. 6 Ende) und Kap. 7 (Klassen, Objekte, Methoden),
   dazu Wiederholungsfragen 65–78. run:1 / run:2 = Ausgabe mit Java 25 geprüft. Wird nach daten-java-kap56.js geladen. */
(function(){
var R=String.raw;
var W=[
["65. Binäre Suche funktioniert nur unter einer bestimmten Voraussetzung – welcher?","Die Daten müssen sortiert sein (bei uns: aufsteigend). Nur dann weiß man nach einem Vergleich mit werte[mitte], in welcher Hälfte man weitersuchen muss."],
["66. Warum braucht eine binäre Suche i. A. deutlich weniger Schritte als eine lineare Suche?","Jeder Schritt halbiert den Suchbereich. Bei n Elementen reichen etwa log₂(n) Schritte (1000 Elemente → ca. 10, 1 Million → ca. 20). Die lineare Suche prüft ein Element nach dem anderen und braucht im schlechtesten Fall n Schritte."],
["67. Wie werden die in einer Klasse deklarierten Variablen genannt?","Attribute oder Instanzvariablen (instance variables, fields)."],
["68. Eine Klasse definiert auch einen Typ – welche praktischen Folgerungen hat dies?","Man kann Variablen, Parameter, Rückgabewerte und Arrays von diesem Typ deklarieren, z. B. Date today; oder Date[] tage; – und beliebig viele Objekte davon erzeugen."],
["69. Was ist die Gemeinsamkeit von Array-Variablen und Variablen von Klassentypen?","Beide sind Referenzvariablen (Zeiger): Sie enthalten nicht das Objekt, sondern verweisen darauf. Eine Deklaration allein erzeugt noch kein Objekt, b = a kopiert nur den Zeiger."],
["70. Was ist ein Objekt?","Eine Instanz einer Klasse: ein mit new erzeugtes „Exemplar“, das eigene Werte für alle Instanzvariablen hat. Die Klasse ist die Schablone."],
["71. Was wird in Java benötigt, um ein Objekt zu erzeugen?","new, der Klassenname und (): new Date(). new liefert einen Zeiger auf das neue Objekt, den man einer Variablen zuweisen muss, sonst ist es nicht mehr auffindbar.","","Date today = new Date();"],
["72. Wie kann auf Instanzvariablen zugegriffen werden?","Mit der Dot-Notation Referenzvariable.Instanzvariable, lesend und schreibend.","","today.day = 1;\nIO.println(today.day);"],
["73. Warum sollen i. A. Klassen auch Methoden enthalten?","Daten und die Operationen darauf gehören zusammen (z. B. Kontostand und einzahlen/abheben). Deshalb definiert man beides in derselben Klasse – Grundidee der objektorientierten Programmierung."],
["74. Welche Arten von Methoden erlaubt Java und wie werden diese unterschieden?","Methoden ohne Rückgabewert (void, „Prozeduren“) und Methoden mit Rückgabewert („Funktionen“): Dort steht statt void der Rückgabetyp im Methodenkopf, und der Rumpf muss mit return Ausdruck; enden."],
["75. Können Methoden auf Instanzvariablen derselben Klasse zugreifen?","Ja, direkt über den Namen (z. B. balance in deposit). Außerdem können sie andere Methoden derselben Klasse aufrufen und ihre Parameter wie Variablen benutzen."],
["76. Wie können in Java Methoden einer Klasse aufgerufen werden?","In derselben Klasse einfach mit methode(...). Von einer anderen Klasse aus braucht man ein Objekt und die Dot-Notation: myAccount.deposit(howmuch);"],
["77. Wozu dient eine return-Anweisung?","Sie bestimmt den Rückgabewert und beendet den Methodenaufruf sofort: return ausdruck; Der Typ des Ausdrucks muss zum Rückgabetyp passen. Mehrere returns in einer Methode sind möglich."],
["78. Kann eine return-Anweisung auch in einer void-Methode verwendet werden?","Ja, als return; ohne Wert. Sie ist dort nicht nötig, beendet die Methode aber vorzeitig."]];
function kat(a,b){return W.slice(a-65,b-64).map(function(w){return w[0]})}
var BINS=R`int links = 0, rechts = werte.length - 1;
int mitte = 0;
while (links <= rechts) {
  mitte = (links + rechts) / 2;
  if (gesucht < werte[mitte])
    rechts = mitte - 1;
  else if (gesucht > werte[mitte])
    links = mitte + 1;
  else
    links = rechts + 1;   // gefunden: Schleife beenden
}`;
var DATE=R`class Date {
  int day;
  String month;
  int year;
}`;
var ACC=R`class Account {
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
}`;
var T=[
{id:"binaersuche",name:"Binäre Suche, Schleifenfehler, Overflow",quelle:"Folien Kap. 6 (S. 113–117)",kat:kat(65,66),
terms:[
["Lineare Suche","Ein Element nach dem anderen prüfen. Funktioniert immer, bei großen Datenmengen aber aufwändig (bis zu n Schritte)."],
["Binäre Suche – Voraussetzung","Das Array muss sortiert sein (aufsteigend, Mehrfachvorkommen erlaubt). Beispiel aus dem Alltag: Lexikon, Telefonbuch."],
["Binäre Suche – Idee","Suchbereich links … rechts. mitte = (links + rechts) / 2. Ist gesucht kleiner als werte[mitte], links weitersuchen (rechts = mitte - 1), ist er größer, rechts weitersuchen (links = mitte + 1). Solange bis gefunden oder der Bereich leer ist (links > rechts).","",BINS],
["Nach der Schleife","Entweder gefunden auf Position mitte, oder der Suchbereich ist erschöpft. Deshalb danach noch einmal prüfen: if (gesucht == werte[mitte]) …"],
["Anzahl der Schritte","Jeder Schritt halbiert den Bereich: ca. log₂(n) Schritte. 10 Elemente → höchstens 4, 1000 → höchstens 10. (Die Zahlen sind ergänzt.)"],
["Endlosschleife für seltene Werte","Schleife terminiert für typische Werte, aber nicht für untypische. Folie: Guthaben wird nie positiv, wenn rate <= gebuehr. Besser diesen Fall vorher ausschließen.","",R`if (rate <= gebuehr)
  IO.println("Zahlung zu gering!");
else {
  anz = 0;
  while (guthaben <= 0) { … }
}`],
["Off-by-one error","Ein Durchlauf zu viel oder zu wenig, meist durch schlampige Bedingungen (< statt <=). Bei der binären Suche ist while (links < rechts) falsch – richtig ist <=.","Mit < wird ein Bereich aus genau einem Element nicht mehr geprüft."],
["== bei Kommazahlen","Test auf Gleichheit passt für ganzzahlige Typen und char, nicht für double/float (Rundungsfehler). Besser auf einen Bereich testen.","0.1 + 0.2 == 0.3 ist false"],
["Tracing","Fehlersuche durch Ausgabe von Variablenwerten an Schlüsselstellen, z. B. die Variablen der Schleifenbedingung in jedem Durchlauf. Auch nach der Fehlersuche: testen!"],
["Overflow bei ganzen Zahlen","int, long, … laufen über und machen am anderen Ende des Wertebereichs weiter („wrap around“).","Integer.MAX_VALUE + 1 ergibt -2147483648"],
["Overflow bei Kommazahlen","Gleitkommatypen liefern Infinity bzw. -Infinity."],
["Division durch 0","double: 1.0 / 0 ist Infinity, 0.0 / 0 ist NaN (Not a Number). int: 5 / 0 löst einen Laufzeitfehler aus (ArithmeticException)."]],
quiz:[
{q:"Wann darf man binär suchen?",o:["Wenn das Array sortiert ist","Immer","Nur bei Arrays mit gerader Länge","Nur wenn jeder Wert einmal vorkommt"],c:[0],e:"Mehrfachvorkommen sind erlaubt, aber sortiert muss es sein."},
{q:"werte = {3, 4, 5, 5, 8, 11, 14, 15, 15, 18}, gesucht = 11. Welche Werte von mitte kommen der Reihe nach vor?",code:BINS,o:["4, 7, 5","4, 5","5, 7, 6","4, 6, 5"],c:[0],e:"0..9 → mitte 4 (8 < 11) → 5..9 → mitte 7 (15 > 11) → 5..6 → mitte 5: gefunden."},
{q:"Was gibt das aus?",code:"int[] werte = {2, 4, 6, 8, 10};\nint gesucht = 7;\nint links = 0, rechts = werte.length - 1, schritte = 0;\nwhile (links <= rechts) {\n  int mitte = (links + rechts) / 2;\n  if (gesucht < werte[mitte]) rechts = mitte - 1;\n  else if (gesucht > werte[mitte]) links = mitte + 1;\n  else links = rechts + 1;\n  schritte++;\n}\nIO.println(schritte + \" \" + links + \" \" + rechts);",o:["`2 3 2`","`3 3 2`","`2 2 3`","`5 5 4`"],c:[0],run:1,e:"Schritt 1: mitte 2, 6 < 7 → links = 3. Schritt 2: mitte 3, 8 > 7 → rechts = 2. Jetzt links > rechts: nicht gefunden nach 2 Schritten."},
{q:"Wie viele Schritte braucht die binäre Suche bei 1000 sortierten Elementen höchstens?",o:["ungefähr 10","ungefähr 500","1000","ungefähr 100"],c:[0],e:"2¹⁰ = 1024: Nach 10 Halbierungen ist nur noch ein Element übrig."},
{q:"Was ist falsch an `while (links < rechts && !gefunden)` in der binären Suche?",o:["Ein Bereich mit genau einem Element wird nicht mehr geprüft","Nichts","Es gibt eine Endlosschleife","Der Compiler meldet einen Fehler"],c:[0],e:"Off-by-one: Bei links == rechts bricht die Schleife zu früh ab. Richtig ist <=."},
{q:"Was gibt das aus?",code:"int x = Integer.MAX_VALUE;\nx = x + 1;\nIO.println(x < 0);",o:["`true`","`false`","Laufzeitfehler","Compilerfehler"],c:[0],run:1,e:"Wrap around: Es geht beim kleinsten int-Wert weiter."},
{q:"Was gibt das aus?",code:"double a = 1.0 / 0;\ndouble b = 0.0 / 0;\nIO.println(a + \" \" + b);",o:["`Infinity NaN`","`0.0 0.0`","Laufzeitfehler","`NaN Infinity`"],c:[0],run:1,e:"Bei Gleitkommazahlen gibt es keinen Laufzeitfehler, sondern spezielle Werte."},
{q:"Was passiert bei `int n = 0; IO.println(10 / n);`?",o:["Laufzeitfehler (ArithmeticException)","Ausgabe Infinity","Ausgabe 0","Compilerfehler"],c:[0],e:"Ganzzahlige Division durch 0 ist nicht erlaubt; der Compiler merkt es aber nicht."},
{q:"Für welche Typen ist ein Test mit `==` gut geeignet?",o:["int","char","double","long"],c:[0,1,3],e:"Bei Kommazahlen besser auf einen Bereich testen, z. B. Math.abs(x - y) < 1e-9."},
{q:"Die Schleife `while (guthaben <= 0) { guthaben = guthaben - gebuehr + rate; anz++; }` terminiert nicht. Wann?",o:["Wenn rate <= gebuehr","Wenn rate > gebuehr","Wenn guthaben > 0 ist","Nie"],c:[0],e:"Dann wird das Guthaben nie größer. Diesen Fall vorher mit if ausschließen."}
]},
{id:"klassen",name:"Klassen & Objekte",quelle:"Folien Kap. 7 (S. 118–123)",kat:kat(67,72),
terms:[
["Motivation","Arrays fassen gleichartige Werte zusammen. Zusammengehörige Werte verschiedener Typen (Datum: Tag, Monat, Jahr) bräuchten sonst n·3 Einzelvariablen."],
["Klasse (class)","Fasst mehrere Variablen (auch verschiedener Typen) zu einem neuen Typ zusammen. Reserviertes Wort class, Name, Definition in { }.","",DATE],
["Attribute / Instanzvariablen","Die Variablen einer Klasse (instance variables, fields). Jedes Objekt hat eigene Werte dafür.","day, month und year in Date"],
["Wo steht die Klasse?","In einer eigenen Datei mit dem Klassennamen (Date.java, im selben Ordner – Kompilieren nicht vergessen) oder gemeinsam mit anderen Klassen in einer Datei, wie in DateDemo."],
["Variable vom Klassentyp","Wird wie bisher deklariert, ist aber ein Zeiger (Referenz). Die Deklaration erzeugt noch kein Objekt.","Date today, birthday;"],
["Objekt erzeugen: new","new Klassenname() erzeugt ein Objekt (eine Instanz) und liefert einen Zeiger darauf. Den muss man einer Variablen zuweisen.","","Date today;\ntoday = new Date();\nAccount myAccount = new Account();"],
["Instanz","Ein Objekt einer Klasse. Die Klasse ist wie eine Schablone: Beliebig viele Objekte sind erzeugbar."],
["null","„Zeiger ins Leere“. Instanzvariablen vom Typ String (allgemein: Referenztypen) eines neuen Objekts sind null, Zahlen 0. Zugriff über eine null-Variable → NullPointerException.","new Date(): day 0, month null, year 0"],
["Dot-Notation","Referenzvariable.Instanzvariable – lesend und schreibend.","","today.day = 1;\ntoday.month = \"Februar\";\ntoday.year = 2015;"],
["Zuweisung zwischen Objektvariablen","Kopiert nur den Zeiger. Danach zeigen beide auf dasselbe Objekt; eine Änderung über die eine Variable sieht man auch über die andere.","","anyDay = today;\nanyDay.month = \"Mai\";\n// today.month ist jetzt auch \"Mai\""]],
quiz:[
{q:"Was gibt DateDemo zuerst aus?",code:DATE+"\n\nvoid main() {\n  Date today = new Date();\n  IO.println(today.day + \".\" + today.month + \" \" + today.year);\n}",o:["`0.null 0`","`0. 0`","Compilerfehler","Laufzeitfehler"],c:[0],run:2,e:"Instanzvariablen haben Standardwerte: 0 für Zahlen, null für String."},
{q:"Was gibt das aus?",code:DATE+"\n\nvoid main() {\n  Date today = new Date();\n  today.month = \"Februar\";\n  Date anyDay = today;\n  anyDay.month = \"Mai\";\n  IO.println(today.month);\n}",o:["`Mai`","`Februar`","`null`","Compilerfehler"],c:[0],run:2,e:"anyDay = today kopiert den Zeiger: Es gibt nur ein Objekt."},
{q:"Was gibt das aus?",code:DATE+"\n\nvoid main() {\n  Date a = new Date();\n  Date b = new Date();\n  a.day = 5;\n  b.day = 5;\n  IO.println((a == b) + \" \" + (a.day == b.day));\n}",o:["`false true`","`true true`","`false false`","`true false`"],c:[0],run:2,e:"== vergleicht bei Objekten die Zeiger: zwei verschiedene Objekte."},
{q:"Was passiert?",code:DATE+"\n\nvoid main() {\n  Date d = null;\n  d.day = 3;\n}",o:["Laufzeitfehler (NullPointerException)","d.day wird 3","Compilerfehler","Es passiert nichts"],c:[0],e:"d zeigt auf kein Objekt. Vorher mit new eines erzeugen."},
{q:"Wie heißen die Variablen day, month, year in der Klasse Date?",o:["Attribute","Instanzvariablen","lokale Variablen","Parameter"],c:[0,1],e:"Auch fields genannt."},
{q:"Was bewirkt `Date today, birthday;`?",o:["Zwei Variablen werden angelegt, aber kein Objekt","Zwei Date-Objekte werden erzeugt","Ein Objekt mit zwei Namen","Einen Compilerfehler"],c:[0],e:"Objekte entstehen erst mit new."},
{q:"Wie viele Date-Objekte gibt es am Ende?",code:"Date a = new Date();\nDate b = a;\nDate c = new Date();\nb = c;",o:["2","3","1","0"],c:[0],e:"new wurde zweimal ausgeführt. Zuweisungen erzeugen keine Objekte."},
{q:"Was ist ein Objekt?",o:["Eine Instanz einer Klasse","Die Klassendefinition","Eine Instanzvariable","Ein Methodenaufruf"],c:[0],e:"Die Klasse ist die Schablone, das Objekt ein Exemplar davon."}
]},
{id:"methodenkap7",name:"Methoden in Klassen, return",quelle:"Folien Kap. 7 (S. 124–133)",kat:kat(73,78),
terms:[
["Daten und Operationen","Ein Konto hat Daten (Kontostand, Name) und Operationen (einzahlen, abheben). Beides gehört in dieselbe Klasse – Bausteine der objektorientierten Programmierung."],
["Methode (method)","Operation einer Klasse. Eine Klasse kann beliebig viele Methoden enthalten.","",ACC],
["void-Methode (Prozedur)","Ohne Rückgabewert. Methodenkopf von void bis inkl. Parameter, danach der Methodenrumpf in { }. Ohne Parameter: leere Klammern ().","","void method_name(parameters) {\n  statement_1\n  statement_2\n}"],
["Methodenname","Gültiger Java-Bezeichner, beginnt mit Kleinbuchstaben, erster Teil soll ein Verb sein.","deposit, getBalance, withdraw"],
["Methode mit Rückgabewert (Funktion)","Statt void steht der Typ des Rückgabewerts. Der Rumpf muss mit einer return-Anweisung enden.","","double getBalance() {\n  return balance;\n}"],
["Was darf der Methodenrumpf?","Auf Instanzvariablen der Klasse zugreifen, andere Methoden derselben Klasse aufrufen und die Parameter wie Variablen benutzen."],
["Methodenaufruf","In derselben Klasse: methode(...). Für eine andere Klasse braucht man ein Objekt und die Dot-Notation: referenzvariable.methode(...)","","Account myAccount = new Account();\nmyAccount.deposit(howmuch);"],
["Aktueller Parameter","Der beim Aufruf übergebene Wert (howmuch in myAccount.deposit(howmuch)). Der formale Parameter steht im Methodenkopf (amount)."],
["Ablauf eines Aufrufs","m erreicht den Aufruf von p → Sprung zur ersten Anweisung von p → p wird abgearbeitet → Rückkehr an die Aufrufstelle → weiter mit der nächsten Anweisung in m. Eine Methode kann weitere Methoden aufrufen."],
["Aufruf ohne / mit Rückgabewert","void-Aufruf mit ; ist eine Anweisung. Ein Aufruf mit Rückgabewert kann überall stehen, wo ein Wert dieses Typs erlaubt ist (Rechnung, Ausgabe, Zuweisung).","","myAccount.deposit(howmuch);\nnow = myAccount.getBalance();"],
["return ausdruck;","Bestimmt den Rückgabewert und beendet den Aufruf. Der Ausdruck muss zuweisungskompatibel zum Rückgabetyp sein. Mehrere returns sind möglich.","","int max(int x, int y) {\n  if (x > y)\n    return x;\n  else\n    return y;\n}"],
["return; in void-Methoden","Nicht nötig, beendet die Methode aber vorzeitig. Ohne Wert."]],
quiz:[
{q:"Was gibt das aus?",code:ACC+"\n\nvoid main() {\n  Account k = new Account();\n  k.deposit(100);\n  k.deposit(-20);\n  k.deposit(5.5);\n  IO.println(k.getBalance());\n}",o:["`Einzahlung unmoeglich` und `105.5`","`85.5`","`105.5`","`Einzahlung unmoeglich` und `85.5`"],c:[0],run:2,e:"Negative Beträge werden abgelehnt, die Meldung kommt vor der Summe."},
{q:"Was gibt das aus?",code:ACC+"\n\nvoid main() {\n  Account a = new Account();\n  Account b = a;\n  a.deposit(10);\n  b.deposit(20);\n  IO.println(a.getBalance());\n}",o:["`30.0`","`10.0`","`20.0`","`0.0`"],c:[0],run:2,e:"a und b zeigen auf dasselbe Konto."},
{q:"Welche Aufrufe sind gültig, wenn `Account k = new Account();` steht?",o:["`k.deposit(5);`","`double d = k.getBalance();`","`double d = k.deposit(5);`","`IO.println(k.getBalance() * 2);`"],c:[0,1,3],e:"deposit ist void und liefert keinen Wert, den man zuweisen könnte."},
{q:"Was meldet der Compiler?",code:"int vorzeichen(int x) {\n  if (x > 0)\n    return 1;\n  else if (x < 0)\n    return -1;\n}",o:["missing return statement","nichts","unreachable statement","void erwartet"],c:[0],e:"Für x == 0 gibt es kein return."},
{q:"Was gibt das aus?",code:"void zeige(int n) {\n  if (n < 0)\n    return;\n  IO.println(\"n = \" + n);\n}\n\nvoid main() {\n  zeige(3);\n  zeige(-1);\n  zeige(0);\n}",o:["`n = 3` und `n = 0`","`n = 3`","`n = 3`, `n = -1`, `n = 0`","Compilerfehler: return ohne Wert"],c:[0],run:2,e:"return; beendet die void-Methode vorzeitig."},
{q:"Was gibt das aus?",code:"int max(int x, int y) {\n  if (x > y)\n    return x;\n  else\n    return y;\n}\n\nvoid main() {\n  IO.println(max(3, 8) + max(-2, -5));\n}",o:["`6`","`11`","`38-2`","`3`"],c:[0],run:2,e:"8 + (-2) = 6. Ein Aufruf mit Rückgabewert darf in einer Rechnung stehen."},
{q:"Was gehört zum Methodenkopf von `double getBalance() { return balance; }`?",o:["double","getBalance","()","return balance;"],c:[0,1,2],e:"return balance; steht im Methodenrumpf."},
{q:"Wie wird `deposit` aus einer anderen Klasse aufgerufen?",o:["über ein Objekt: konto.deposit(10);","deposit(10);","Account.deposit(10);","new deposit(10);"],c:[0],e:"Man braucht ein Objekt und die Dot-Notation (weitere Möglichkeiten kommen später)."},
{q:"In welcher Reihenfolge erscheint die Ausgabe?",code:"void p() {\n  IO.println(\"B\");\n}\n\nvoid main() {\n  IO.println(\"A\");\n  p();\n  IO.println(\"C\");\n}",o:["A B C","A C B","B A C","A C"],c:[0],run:2,e:"Nach dem Ende von p geht es direkt nach der Aufrufstelle weiter."}
]}];
var L=FACH.java.themen;
function pos(id){for(var i=0;i<L.length;i++) if(L[i].id===id) return i; return L.length}
L.splice.apply(L,[pos("arrays2d")+1,0].concat(T));
L.splice(pos("wiederholung2")+1,0,{id:"wiederholung3",name:"Wiederholungsfragen Kap. 6–7",quelle:"Wiederholungsfragen (PDF), Nr. 65–78",terms:W,
quiz:[
{q:"Welche Voraussetzung braucht die binäre Suche?",o:["sortierte Daten","keine doppelten Werte","eine gerade Anzahl Elemente","ein 2D-Array"],c:[0],e:"Sonst weiß man nicht, in welcher Hälfte man weitersucht."},
{q:"Was haben Array-Variablen und Variablen von Klassentypen gemeinsam?",o:["Beide sind Zeiger (Referenzen)","Beide enthalten ihre Werte direkt","Beide haben length","Beide brauchen kein new"],c:[0],e:"Zuweisung kopiert jeweils nur den Zeiger."},
{q:"Was braucht man, um ein Objekt zu erzeugen?",o:["new","den Klassennamen mit ()","return","eine for-Schleife"],c:[0,1],e:"new Date()"},
{q:"Welche Arten von Methoden gibt es (Kap. 7)?",o:["ohne Rückgabewert (void)","mit Rückgabewert (Typ statt void)","nur mit Parametern","nur ohne Parameter"],c:[0,1],e:"Mit Rückgabewert braucht return ausdruck;"},
{q:"Darf in einer void-Methode `return;` stehen?",o:["Ja, es beendet die Methode","Nein, nie","Nur am Ende","Nur mit Wert"],c:[0],e:"Es ist nicht nötig, aber erlaubt."}]});
FACH.java.hinweis="Die Vorlesung verwendet Java 25 mit kompakter Syntax: Ein Programm beginnt mit void main() { … } und gibt mit IO.println(…) aus. Eingebaut sind die Folien bis S. 133 (Kap. 1–7: bis Klassen, Objekte, Methoden). Die Themen sind in Abschnitte gegliedert – zum Aufklappen antippen. Unter jedem Thema siehst du, welche Wiederholungsfragen dazugehören; die Fragen 1–78 gibt es auch als Lernkarten (Tipp: „Erklärungen verdecken“ anhaken). Die alten PS-Mini-Tests 2020 sind an Java 25 angepasst und haben teils abgewandelte Fragen („Variante“).";
FACH.java.zeichen.push({g:"Klassen (Kap. 7)",rows:[
["class Date { … }","Klasse","neuer Typ mit Attributen",""],["new Date()","Objekt erzeugen","liefert Zeiger",""],
["today.day","Dot-Notation","Instanzvariable lesen/schreiben",""],["konto.deposit(5)","Methodenaufruf","über ein Objekt",""],
["null","kein Objekt","Zugriff → NullPointerException",""],["return x; / return;","Rückgabe / Ende","mit Wert / in void-Methoden",""]]});
})();
