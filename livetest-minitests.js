/* Mini-Tests 01–08 aus Proseminar/PS_miniTestFragen2020.pdf im Originalformat (Lückentext, Mehrfachauswahl, Reihenfolge, Ausgabe, Code schreiben).
   SavitchIn/System.out auf IO umgestellt, static/public bei Methoden entfernt (Java-25-Kompaktdatei). Lösungen neu erarbeitet und mit Java 25 geprüft –
   das PDF zeigt einen bewerteten Versuch, mehrere Antworten dort sind falsch. Wird nach livetest-java.js geladen. */
(function(){
if(!window.LTF) return;
var R=String.raw, F=LTF.fragen, mt="";
function add(o){o.mt=mt;o.id="mt"+mt+"_"+o.id;F.push(o)}
function lu(id,min,titel,text,code,b,e,ex){var o={id:id,typ:"luecke",min:min,titel:titel,text:text,code:code,b:b,e:e,main:""};for(var k in ex||{})o[k]=ex[k];add(o)}
function mf(id,min,titel,text,code,opts,richtig,e,codeOpts){add({id:id,typ:"mehrfach",min:min,titel:titel,text:text,code:code,opts:opts,richtig:richtig,e:e,codeOpts:!!codeOpts})}
function rf(id,min,titel,text,code,lines,wrap,inps,e){add({id:id,typ:"reihenfolge",min:min,titel:titel,text:text,code:code,lines:lines,wrap:wrap,inps:inps,e:e})}
function au(id,min,titel,text,code,soll,e){add({id:id,typ:"ausgabe",min:min,titel:titel,text:text,code:code,soll:soll,e:e})}
function gu(id,min,code,ok,e){add({id:id,typ:"gueltig",min:min,titel:"Gültiger Java-Code?",text:"Ist das folgende Programmfragment gültiger Java-Code?",code:code,ok:ok,e:e})}
function cd(id,min,titel,text,code,start,loesung,main,inps,e){add({id:id,typ:"code",min:min,titel:titel,text:text,code:code,start:start,loesung:loesung,main:main,inps:inps,e:e})}
var LIES="Integer.parseInt(IO.readln())";

/* ---------- Test 01 ---------- */
mt="01";
lu("rechteck",3,"Rechteck: Typen ergänzen","Vervollständigen Sie das folgende Programm:",
R`IO.println("Geben Sie die zwei Seitenlängen eines Rechtecks ein.");
__ a = Double.parseDouble(IO.readln());
__ b = Double.parseDouble(IO.readln());
__ c = 2*(a+b);
__ d = a*b;
IO.println("Die Fläche des Rechtecks ist " + __);`,[["double","var"],["double","var"],["double","var"],["double","var"],["d"]],
"Die Seitenlängen sind Kommazahlen, also double – und damit auch Umfang c und Fläche d. Gefragt ist die Fläche: d (c wäre der Umfang). Seit Java 10 ginge auch var.",
{wrap:"void main() {\n@@\n}",inps:[["3","4"],["2.5","2"]]});
rf("max2",3,"Zeilen ordnen: größere Zahl","Ordnen Sie die Zeilen des Programms, damit es folgende Aufgabe erfüllt: Das Programm soll zwei vom Benutzer eingegebene Zahlen vergleichen und ausgeben, welche größer ist.","",
["int a = "+LIES+";\nint b = "+LIES+";","if (a >= b)","IO.println(\"Max. in a\");","else","IO.println(\"Max. in b\");"],
"void main() {\n@@\n}",[["3","5"],["7","2"],["4","4"]],
"Erst einlesen, dann if mit der Anweisung für den true-Fall, danach else mit der Anweisung für den false-Fall. (Im PDF war die Reihenfolge falsch: else direkt nach if geht nicht.)");
mf("aussagen",2,"Aussagen über Java","Welche der folgenden Aussagen gelten für Java?","",
["Eine public Klasse muss den gleichen Namen haben wie die Datei (ohne Dateiendung), in der sie deklariert wurde.","Variablen müssen vor der Benutzung deklariert werden.","Der Name einer Klasse muss mit dem Namen der Datei beginnen.","Wird einer Variablen mit := ein Wert zugewiesen, kann sie danach nicht mehr verändert werden.","Variablendeklarationen müssen vor allen anderen Anweisungen stehen.","Pro Zeile kann nur eine Variable deklariert werden."],[0,1],
"Zuweisung ist in Java =, := gibt es nicht. Deklarationen dürfen überall im Block stehen (nur vor der Benutzung), und int a, b; deklariert zwei Variablen in einer Zeile. (Im PDF steht „eine Java-Klasse“ – genau genommen gilt das nur für public Klassen.)");
lu("zahlen",3,"Welche Zahlen werden ausgegeben?","Welche Zahlen gibt das folgende Programmfragment aus?",
R`int a = 3;
int b = 2;
int c = a * a;
IO.println(c);   // gibt __ aus
a = c;
IO.println(b);   // gibt __ aus
c = a * b;
IO.println(c);   // gibt __ aus`,[["9"],["2"],["18"]],
"c = 3 · 3 = 9. b ist unverändert 2. Danach ist a = 9, also c = 9 · 2 = 18.",{norun:true});
mf("typen",1,"Mögliche Typen","Mit welchen der folgenden Typen bzw. Wörter kann eine Variable deklariert werden?","",
["long","int","static","set","declare","var","if","double"],[0,1,5,7],
"long, int und double sind Typen. var geht seit Java 10 für lokale Variablen (der Typ wird aus dem Wert abgeleitet, z. B. var x = 5;). static und if sind reservierte Wörter, set und declare gibt es in Java nicht.");

/* ---------- Test 02 ---------- */
mt="02";
rf("max3",3,"Zeilen ordnen: Maximum von drei","Bringen Sie die folgenden Codefragmente in eine Reihenfolge, sodass am Ende in m das Maximum aus a, b und c steht.","int a = ...; int b = ...; int c = ...; int m;",
["m = a;","if (b > m)","m = b;","if (c > m)","m = c;"],
"void main() {\n  int a = "+LIES+";\n  int b = "+LIES+";\n  int c = "+LIES+";\n  int m;\n@@\n  IO.println(m);\n}",[["1","2","3"],["3","2","1"],["2","9","4"],["5","5","1"],["-1","-7","-3"]],
"Zuerst m mit a vorbelegen, dann b und c jeweils mit dem bisherigen Maximum vergleichen. (b und c dürfen auch vertauscht sein.)");
mf("gleich",3,"Gleiche Ausgabe","Die Variable `double a` ist mit einem beliebigen Wert vorbelegt. Welche der folgenden Programmfragmente geben das Gleiche aus wie dieses?",
R`int i = 0;
while (i < 2) {
  IO.println(a*(i+1));
  i++;
}`,
["IO.println(a);\nIO.println(a);",R`int i = 0;
while (i < 2) {
  IO.println(a);
  a = a * 2;
  i++;
}`,"IO.println(a);\nIO.println(2*a);",R`int i = 0;
while (i < 2) {
  a = a * 2;
  IO.println(a);
  i++;
}`,R`int i = 1;
while (i <= 2) {
  IO.println(a*i);
  i++;
}`],[1,2,4],
"Das Original gibt a und 2·a aus. Variante 2 verdoppelt a erst nach der Ausgabe – passt. Variante 4 verdoppelt vorher und gibt 2·a und 4·a aus.",true);
lu("wurzel",3,"Abgerundete Wurzel","Im folgenden Programm soll die abgerundete Wurzel einer Zahl berechnet werden. Z. B. soll für die Eingabe a = 6 die Zahl 2 ausgegeben werden. Ergänzen Sie:",
R`int a = Integer.parseInt(IO.readln());
int w = __;
while (w*w __ a) {
  w = w + 1;
}
IO.println(__);`,[["0"],["<="],["w-1","w - 1"]],
"w wird so lange erhöht, wie w² noch ≤ a ist. Nach der Schleife ist w eins zu groß (w² > a), darum w - 1. Für 6: w wird 3 (9 > 6), Ausgabe 2.",
{wrap:"void main() {\n@@\n}",inps:[["6"],["9"],["0"],["1"],["15"]]});
au("tabelle",3,"Werte nach jeder Iteration","Was gibt folgendes Programm aus? (Tipp: Notieren Sie sich die Werte der Variablen nach jeder Iteration.)",
R`int i = 0;
int a = 3;
int b = 0;
while (i < 3) {
  b = a;
  a = a * 2 - 1;
  i = i + 1;
}
IO.println(a - b);`,"8","a: 3 → 5 → 9 → 17, b ist jeweils der alte Wert (zuletzt 9). 17 - 9 = 8.");

/* ---------- Test 03 ---------- */
mt="03";
cd("interval",4,"intervalCheck","Die Methode `intervalCheck(a, b, c)` überprüft die relative Position der Zahl a zum offenen Intervall (b, c) – b und c gehören nicht dazu. Sie liefert 0, wenn a in (b, c) liegt, -1, wenn a links davon liegt, und 1, wenn a rechts davon liegt. Ergänzen Sie die Definition der Methode.","",
"int intervalCheck(int a, int b, int c) {\n  \n}",
R`int intervalCheck(int a, int b, int c) {
  if (a > b)
    if (a < c)
      return 0;
    else
      return 1;
  return -1;
}`,R`void main() {
  IO.println(intervalCheck(5, 2, 8));
  IO.println(intervalCheck(1, 2, 8));
  IO.println(intervalCheck(9, 2, 8));
  IO.println(intervalCheck(2, 2, 8));
  IO.println(intervalCheck(8, 2, 8));
}`,null,"Offenes Intervall: a == b liegt schon links (-1), a == c schon rechts (1). Darum > b und < c.");
au("ij",3,"Zwei Zähler","Was ist die Ausgabe des folgenden Programms, wenn 3 eingegeben wird?",
R`int n = Integer.parseInt(IO.readln());
int i = 0;
int j = 0;
int m = n + 10;
while (n < m) {
  i = i + 1;
  j = j + m - n;
  n = n + 1;
  m = m - 1;
}
IO.println("i=" + i + ", j=" + j);`,"i=5, j=30","Der Abstand m - n ist am Anfang 10 und schrumpft pro Durchlauf um 2: 10 + 8 + 6 + 4 + 2 = 30 nach 5 Durchläufen – egal, welche Zahl eingegeben wird.");
cd("indent",5,"printIndent","Die Methode `printIndent` gibt eine Zahl mit einer gegebenen Einrückung (offset Leerzeichen) aus und liefert true. Ist der Einrückungswert negativ, gibt sie nichts aus und liefert false. Ergänzen Sie die Definition so, dass das Codestück davor funktioniert:",
R`boolean erfolg = false;
int offset = Integer.parseInt(IO.readln());
double a = Double.parseDouble(IO.readln());
erfolg = printIndent(offset, a);
if (erfolg)
  IO.println("Printed!");
else
  IO.println("NOT Printed!");`,
"boolean printIndent(int offset, double wert) {\n  \n}",
R`boolean printIndent(int offset, double wert) {
  if (offset >= 0) {
    int i = 0;
    while (offset > i) {
      IO.print(" ");
      i = i + 1;
    }
    IO.println(wert);
    return true;
  }
  return false;
}`,R`void main() {
  boolean erfolg = false;
  int offset = Integer.parseInt(IO.readln());
  double a = Double.parseDouble(IO.readln());
  erfolg = printIndent(offset, a);
  if (erfolg)
    IO.println("Printed!");
  else
    IO.println("NOT Printed!");
}`,[["3","2.5"],["0","7"],["-1","4"]],"Rückgabetyp boolean, weil erfolg = printIndent(…) zugewiesen wird. offset Leerzeichen mit einer Schleife, danach die Zahl. Bei negativem offset sofort false.");
lu("maxfactor",4,"maxFactor verwenden","Die Methode `maxFactor` ermittelt den größten Teiler von n, der kleiner als n ist. Ergänzen Sie den Programmteil so, dass alle Zahlen von 2 bis zur Obergrenze limit ausgegeben werden, deren größter Teiler größer als 1 ist. Verwenden Sie maxFactor.",
R`int maxFactor(int n) {
  int i = n / 2;
  while (i > 1) {
    if (n % i == 0)
      return i;
    i = i - 1;
  }
  return i;
}

void main() {
  int limit = Integer.parseInt(IO.readln());
  int help = __;
  while (help <= limit) {
    if (__ __ 1)
      IO.print(help + ", ");
    help = __;
  }
}`,[["2","3","4"],["maxFactor(help)"],[">"],["help+1","help + 1"]],
"Gesucht sind die Zahlen, die keine Primzahlen sind: Dort ist der größte echte Teiler > 1. Start 2 (3 oder 4 ergeben dieselbe Ausgabe, weil 2 und 3 Primzahlen sind).",
{inps:[["20"],["4"],["2"]]});

/* ---------- Test 04 ---------- */
mt="04";
lu("endlos",6,"Endlosschleife reparieren","Folgendes Programmstück ist eine Endlosschleife. Ändern Sie die einzelnen Anweisungen so, dass die Schleife terminiert. Muss eine Anweisung nicht geändert werden, schreiben Sie sie unverändert hin.\nOriginal: `int n = 1;` · `n = 0;` · `n = n + 1;`",
R`__
while (n != 100) {
  if (n % 2 == 1)
    __
  else
    __
}
IO.println(n);`,[["int n = 1;"],["n = n + 1;","n++;","n += 1;","n = n + 3;"],["n = n + 1;","n = n + 2;","n++;","n += 2;","n += 1;"]],
"Mit n = 0 im ungeraden Fall springt n immer zwischen 1 und 0 hin und her. Ungerade Zahlen müssen weiterwachsen (z. B. + 1), dann wird n irgendwann genau 100. (Die Lösung im PDF ist falsch: dort bleibt n = 0.)",
{wrap:"void main() {\n@@\n}"});
au("result",4,"Zähler mit if","Was gibt folgendes Programmstück aus?",
R`int n = 11;
int k = 9;
int result = 0;
int i = 0;
while (i < n) {
  if (i > k)
    ++result;
  ++i;
}
IO.println(result);`,"1","i läuft von 0 bis 10. Nur i = 10 ist größer als 9.");
lu("summe",5,"Summe 1 bis n mit do-while","Vervollständigen Sie das Programmstück, das die Zahlen von 1 bis n aufsummiert. Das Ergebnis soll nach der Schleife in sum stehen (n ist eine beliebige positive Zahl > 0).",
R`int n = Integer.parseInt(IO.readln());
int k = __;
int sum = __;
do {
  sum = __ + k;
  __;
} while (k __ 0);
IO.println(sum);`,[["n"],["0"],["sum"],["--k","k--","k = k - 1","k -= 1"],[">"]],
"Rückwärts zählen: k beginnt bei n, wird jedes Mal addiert und verringert, bis 0 erreicht ist. do-while passt, weil n > 0 ist.",
{wrap:"void main() {\n@@\n}",inps:[["4"],["1"],["10"]]});

/* ---------- Test 05 ---------- */
mt="05";
gu("newleer",1,"int[] a = new int[];",false,"Bei new muss die Länge oder eine Werteliste stehen: new int[3] oder new int[]{1, 2, 3}.");
lu("bubblemin",7,"Minimum nach vorne schieben","Vervollständigen Sie das Programmfragment so, dass das Minimum der im Array a vorkommenden Zahlen ausgegeben wird. Alle Zahlen im Array sollen erhalten bleiben, nur die Reihenfolge darf sich ändern.\nKurze Erklärung: Es wird immer überprüft, ob ein Element kleiner ist als das danebenliegende. Wenn ja, werden die zwei getauscht. Damit schiebt man das kleinste Element schrittweise nach vorne.",
R`for (int i = __; i > __; i--)
  if (a[i] __ a[i-1]) {
    int h = __;
    a[i] = __;
    a[i-1] = __;
  }
IO.println(a[0]);`,[["a.length-1","a.length - 1"],["0"],["<"],["a[i]"],["a[i-1]","a[i - 1]"],["h"]],
"Von hinten nach vorne vergleichen: i beginnt beim letzten Index und geht bis 1 (i > 0), weil mit a[i-1] verglichen wird. Getauscht wird mit einer Hilfsvariablen.",
{wrap:"void main() {\n  int[][] tests = {{5, 3, 8, 1, 4}, {2}, {9, -4, 0, -4}, {1, 2, 3}};\n  for (int[] a : tests) {\n@@\n  }\n}"});
mf("anweisungen",3,"Fehlerfreie Anweisungen","Die Variablen sind wie folgt initialisiert. Welche der folgenden Anweisungen können fehlerfrei ausgeführt werden?",
"int[] a;\na = new int[] {1, 2, 3};\nint i = 2;",
["a[a.length] = i;","a[0] = i;","a[i+1] = 6;","a[i-1] = 6;"],[1,3],
"Gültige Indizes sind 0 bis 2. a[a.length] ist a[3] und a[i+1] ebenfalls a[3] – beides Laufzeitfehler (ArrayIndexOutOfBoundsException).",true);
au("ausgabe",4,"Array-Schleife","Welche Ausgabe wird von dem Programmfragment erzeugt?",
R`int[] a;
a = new int[] {2, 3, 2};
for (int i = 0; i < a.length-1; i++)
  a[i+1] = a[i] * 2;
IO.println(a[2] - a[0]);`,"6","a[1] = 2 · 2 = 4, a[2] = 4 · 2 = 8. 8 - 2 = 6.");

/* ---------- Test 06 ---------- */
mt="06";
lu("removelast",6,"removeLast","Die folgende Methode soll ein neues Array zurückgeben, das alle bis auf das letzte Element des übergebenen int-Arrays enthält:",
R`__ removeLast(int[] arr) {
  __ r = __[__];
  for (int i = __; i < __; i++)
    __ = __;
  return __;
}`,[["int[]"],["int[]"],["new int"],["arr.length-1","arr.length - 1"],["0"],["arr.length-1","arr.length - 1","r.length"],["r[i]"],["arr[i]"],["r"]],
"Das neue Array ist um 1 kürzer. Kopiert werden die Indizes 0 bis arr.length - 2, also i < arr.length - 1 (oder i < r.length).",
{main:"void main() {\n  IO.println(Arrays.toString(removeLast(new int[]{1, 2, 3, 4})));\n  IO.println(Arrays.toString(removeLast(new int[]{7})));\n}"});
lu("setzero",3,"setZero","Gegeben ist folgende Methode. Geben Sie an, was das Programmstück ausgibt:",
R`void setZero(int[] a, int b) {
  a[0] = 0;
  b = 0;
}

int[] c = new int[] {2, 3};
int d = 4;
setZero(c, d);
IO.println(c[0]);   // gibt __ aus
IO.println(d);      // gibt __ aus`,[["0"],["4"]],
"Über den Zeiger a ändert die Methode das Array des Aufrufers: c[0] wird 0. b ist nur eine Kopie von d – d bleibt 4.",{norun:true});
lu("rest",6,"Werte mit Übertrag","Was gibt folgendes Programmstück aus?",
R`int[] e = new int[] {3, 5, 3, 2};
int f = 0;
for (int i = 0; i < e.length; i++) {
  e[i] = e[i] + f;
  f = e[i] % 2;
  e[i] = e[i] - f;
}
IO.println(e[0]);   // gibt __ aus
IO.println(e[1]);   // gibt __ aus
IO.println(e[2]);   // gibt __ aus
IO.println(e[3]);   // gibt __ aus
IO.println(f);      // gibt __ aus`,[["2"],["6"],["2"],["2"],["1"]],
"i = 0: 3 → f = 1, e[0] = 2. i = 1: 5 + 1 = 6 → f = 0, e[1] = 6. i = 2: 3 → f = 1, e[2] = 2. i = 3: 2 + 1 = 3 → f = 1, e[3] = 2. Am Ende f = 1.",{norun:true});

/* ---------- Test 07 ---------- */
mt="07";
lu("transform",5,"transform auf einer Matrix","Die Methode wird mit dem angegebenen Argument m aufgerufen. Wie sieht das 2D-Array nach dem Methodenaufruf aus?",
R`void transform(int[][] m) {
  for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) {
      if (i == j) {
        m[i][j] = m[i][j] - m[j][i];
      } else if (i + j == m.length-1) {
        m[i][j] = 0;
        m[j][i] = 0;
      }
    }
  }
}
// vorher:  [  7  -3   1   6 ]
//          [  2  -2   9  -5 ]
//          [  0   1   0   3 ]
//          [  1   4   7  -1 ]
// nachher:
[ __ __ __ __ ]
[ __ __ __ __ ]
[ __ __ __ __ ]
[ __ __ __ __ ]`,[["0"],["-3"],["1"],["0"],["2"],["0"],["0"],["-5"],["0"],["0"],["0"],["3"],["0"],["4"],["7"],["0"]],
"Auf der Hauptdiagonale (i == j) ist m[i][j] und m[j][i] dasselbe Element: x - x = 0. Auf der Nebendiagonale (i + j == 3) wird ebenfalls 0 gesetzt (m[j][i] liegt dort auch auf der Nebendiagonale). Alles andere bleibt. (Die Antwort im PDF ist falsch.)",{norun:true});
cd("checkcourses",6,"checkCourses","Gegeben ist die Klasse StudentGrades. Die Methode `checkCourses` soll überprüfen, ob alle Lehrveranstaltungen von stud1 auch in stud2 enthalten sind (true), sonst false. Strings mit equals vergleichen.","",
R`class StudentGrades {
  String[] courses;
  int[] grades;
}

boolean checkCourses(StudentGrades stud1, StudentGrades stud2) {

}`,
R`class StudentGrades {
  String[] courses;
  int[] grades;
}

boolean checkCourses(StudentGrades stud1, StudentGrades stud2) {
  String[] c2s = stud2.courses;
  for (String c1 : stud1.courses) {
    int i = 0;
    for (; i < c2s.length; i++) {
      if (c1.equals(c2s[i])) {
        break;
      }
    }
    if (i == c2s.length) {
      return false;
    }
  }
  return true;
}`,R`StudentGrades mk(String[] c) {
  StudentGrades s = new StudentGrades();
  s.courses = c;
  return s;
}

void main() {
  StudentGrades a = mk(new String[]{"EP", "DR"});
  StudentGrades b = mk(new String[]{"FS", "DR", "EP"});
  StudentGrades c = mk(new String[]{"EP"});
  StudentGrades leer = mk(new String[]{});
  IO.println(checkCourses(a, b));
  IO.println(checkCourses(b, a));
  IO.println(checkCourses(c, a));
  IO.println(checkCourses(a, c));
  IO.println(checkCourses(leer, a));
  IO.println(checkCourses(a, leer));
}`,null,"Für jede LV von stud1 in stud2 suchen. Wird eine nicht gefunden (die Suche läuft bis zum Ende durch), sofort false. Erst wenn alle gefunden wurden, true. Strings nie mit == vergleichen.");
mf("fehler",4,"Codestücke mit Fehlern","Gegeben ist die Klasse `StudentGrades` mit `String[] courses` und `int[] grades`. Markieren Sie jedes Codestück, das zumindest einen Fehler enthält (Syntaxfehler, Laufzeitfehler, logischer Fehler).","",
[R`// gibt ein StudentGrades-Objekt aus
String student = new StudentGrades();
IO.println(student);`,R`// setzt alle Noten auf Eins
void setHighestGrades(StudentGrades s) {
  for (int i = 0; i < s.grades.length; i++) {
    s[i].grades = 1;
  }
}`,R`// liefert die Lehrveranstaltungen zurück
String[] getCourses(StudentGrades s) {
  return s.courses;
}`,R`// setzt alle Noten auf 0
void resetGrades(StudentGrades s) {
  for (int grade : s.grades) {
    grade = 0;
  }
}`,R`// setzt die Noten eines StudentGrades-Objekts
StudentGrades setGrades(StudentGrades s, int[] newGrades) {
  s.grades = newGrades;
  return s;
}`],[0,1,3],
"1: Ein StudentGrades-Objekt passt nicht in eine String-Variable. 2: s ist kein Array – richtig wäre s.grades[i] = 1. 4: for-each ändert nur die Kopie grade, nicht das Array (logischer Fehler). 3 und 5 sind korrekt.",true);

/* ---------- Test 08 (Vererbung) ---------- */
mt="08";
var ROOM=R`class Room {
  private String name;   //Bezeichnung des Raums
  private int seats;     //Sitzplaetze

  public Room(String name, int c) {
    this.name = name;
    this.seats = c;
  }

  public String getName() {
    return name;
  }

  public int getSeats() {
    return seats;
  }

  public String toString() {
    return name + "/" + seats;
  }
}`;
var LECT=R`class LectureRoom extends Room {
  private boolean projector;   //Beamer vorhanden

  public LectureRoom(String name, int c, boolean p) {
    super(name, c);
    projector = p;
  }

  public boolean hasProjector() {
    return projector;
  }

  public String toString() {
    String s;
    if (projector)
      s = "+B";
    else
      s = "-B";
    return super.toString() + "/" + s;
  }
}`;
mf("vererbung",1,"Aussagen zur Vererbung","Markieren Sie alle Aussagen, die auf Vererbung (Inheritance) in Java zutreffen.","",
["Durch die Erstellung von Unterklassen wird Wiederverwendung von Code (code reuse) ermöglicht.","Eine Unterklasse erbt die Eigenschaften der Oberklasse.","In der Unterklasse sind alle Deklarationen der geerbten Instanzvariablen nochmals anzugeben.","Die Erstellung einer Unterklasse bedeutet Generalisierung."],[0,1],
"Geerbte Instanzvariablen werden nicht noch einmal deklariert. Eine Unterklasse ist eine Spezialisierung, die Oberklasse die Generalisierung.");
lu("rooms",5,"Ausgabe mit toString","Es sind folgende Klassen gegeben. Was gibt das Codestück am Ende aus?",
ROOM+"\n\n"+LECT+R`

Room r1 = new Room("Aula", 500);
Room r2 = new LectureRoom("T01", 120, true);
IO.println(r1);   // gibt __ aus
IO.println(r2);   // gibt __ aus`,[["Aula/500"],["T01/120/+B"]],
"println ruft toString auf – und zwar die des tatsächlichen Objekts (dynamisches Binden): r2 ist ein LectureRoom, dessen toString hängt /+B an super.toString() an.",{norun:true});
cd("reduced",4,"reducedSeats","Erstellen Sie für die Klasse LectureRoom die Methode `reducedSeats()`, die die auf 25 % reduzierte Zahl der Sitzplätze zurückgibt (alle Berechnungen ganzzahlig). Die Klasse Room ist wie oben (seats ist private, es gibt getSeats()).",ROOM,
LECT.replace(/\n}$/,"\n\n  \n}"),
LECT.replace(/\n}$/,"\n\n  public int reducedSeats() {\n    return getSeats() * 25 / 100;\n  }\n}"),
ROOM+R`

void main() {
  LectureRoom a = new LectureRoom("T01", 120, true);
  LectureRoom b = new LectureRoom("HS", 7, false);
  LectureRoom c = new LectureRoom("Aula", 501, true);
  IO.println(a.reducedSeats());
  IO.println(b.reducedSeats());
  IO.println(c.reducedSeats());
}`,null,"seats ist in Room private – die Unterklasse kommt nur über getSeats() daran. Erst multiplizieren, dann dividieren: seats / 100 * 25 würde bei ganzen Zahlen zu früh abrunden (getSeats() / 4 geht auch).");
cd("delete",5,"RoomList.delete","Die Klasse RoomList verwaltet Room-Objekte. Erstellen Sie die Methode `delete`, die das Objekt an der Position pos zurückgibt und es aus der Liste löscht (auf null setzt). Ist pos ungültig oder dort null, ist null zurückzugeben.",ROOM,
R`class RoomList {
  private Room[] list;   //Liste der Raeume

  public RoomList(int c) {
    list = new Room[c];
  }

  public void set(int pos, Room r) {
    list[pos] = r;
  }

  public Room delete(int pos) {

  }
}`,R`class RoomList {
  private Room[] list;   //Liste der Raeume

  public RoomList(int c) {
    list = new Room[c];
  }

  public void set(int pos, Room r) {
    list[pos] = r;
  }

  public Room delete(int pos) {
    if (pos < 0 || pos >= list.length)
      return null;
    Room r = list[pos];
    list[pos] = null;
    return r;
  }
}`,ROOM+R`

void main() {
  RoomList l = new RoomList(3);
  l.set(0, new Room("Aula", 500));
  l.set(2, new Room("T01", 120));
  IO.println(l.delete(0));
  IO.println(l.delete(0));
  IO.println(l.delete(1));
  IO.println(l.delete(3));
  IO.println(l.delete(-1));
  IO.println(l.delete(2));
}`,null,"Zuerst die Position prüfen (sonst ArrayIndexOutOfBoundsException), dann das Objekt merken, den Platz auf null setzen und das gemerkte Objekt zurückgeben. Ist dort schon null, kommt automatisch null zurück.");
F.forEach(function(q){if(q.mt==="08")q.mthinweis="Vererbung – Stoff nach Kap. 7"});
})();
