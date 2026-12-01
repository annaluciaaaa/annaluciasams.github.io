/* Vorbereitung auf die PS-Tests 6, 7, 8 (Themen wie Test06–08 im PDF): neue Fragen im selben Format.
   Test 6: Arrays & Methoden · Test 7: 2D-Arrays & Klassen mit Arrays · Test 8: Vererbung. Alles mit Java 25 geprüft. Nach livetest-minitests.js laden. */
(function(){
if(!window.LTF) return;
var R=String.raw, F=LTF.fragen, vb="";
function add(o){o.vb=vb;o.id="vb"+vb+"_"+o.id;F.push(o)}
function lu(id,min,titel,text,code,b,e,ex){var o={id:id,typ:"luecke",min:min,titel:titel,text:text,code:code,b:b,e:e,main:""};for(var k in ex||{})o[k]=ex[k];add(o)}
function mf(id,min,titel,text,code,opts,richtig,e,codeOpts){add({id:id,typ:"mehrfach",min:min,titel:titel,text:text,code:code,opts:opts,richtig:richtig,e:e,codeOpts:!!codeOpts})}
function au(id,min,titel,code,soll,e,voll){add({id:id,typ:"ausgabe",min:min,titel:titel,text:voll?"Was gibt dieses Programm aus?":"Was gibt das folgende Programmstück aus?",code:code,soll:soll,e:e,voll:!!voll})}
function gu(id,code,ok,e,voll){add({id:id,typ:"gueltig",min:1,titel:"Gültiger Java-Code?",text:voll?"Ist das folgende Programm gültiger Java-Code (kompiliert es)?":"Ist das folgende Programmfragment gültiger Java-Code?",code:code,ok:ok,e:e,voll:!!voll})}
function cd(id,min,titel,text,code,start,loesung,main,e){add({id:id,typ:"code",min:min,titel:titel,text:text,code:code,start:start,loesung:loesung,main:main,e:e})}

/* ================= Test 6: Arrays & Methoden ================= */
vb="06";
lu("append",5,"append","Die Methode soll ein neues Array liefern, das alle Elemente von arr und am Ende zusätzlich x enthält. Ergänzen Sie:",
R`int[] append(int[] arr, int x) {
  int[] r = new int[__];
  for (int i = 0; i < __; i++)
    r[i] = __;
  r[__] = x;
  return r;
}`,[["arr.length+1","arr.length + 1"],["arr.length"],["arr[i]"],["arr.length","r.length-1","r.length - 1"]],
"Das neue Array ist um 1 länger. Kopiert werden alle alten Elemente, x kommt auf den letzten Index: arr.length (= r.length - 1).",
{main:"void main() {\n  IO.println(Arrays.toString(append(new int[]{1, 2}, 9)));\n  IO.println(Arrays.toString(append(new int[]{}, 5)));\n}"});
lu("removefirst",6,"removeFirst","Die Methode soll ein neues Array zurückgeben, das alle bis auf das **erste** Element des übergebenen Arrays enthält (arr.length >= 1):",
R`__ removeFirst(int[] arr) {
  __ r = __[__];
  for (int i = __; i < arr.length; i++)
    __ = arr[i];
  return r;
}`,[["int[]"],["int[]"],["new int"],["arr.length-1","arr.length - 1"],["1"],["r[i-1]","r[i - 1]"]],
"Gegenstück zu removeLast aus Test 06: Kopiert wird ab Index 1, und jedes Element rückt um einen Platz nach vorne (r[i - 1]).",
{main:"void main() {\n  IO.println(Arrays.toString(removeFirst(new int[]{1, 2, 3, 4})));\n  IO.println(Arrays.toString(removeFirst(new int[]{7})));\n}"});
lu("rotate",5,"Nach links rotieren","Die Methode soll alle Elemente um eine Stelle nach links schieben, das erste Element kommt ans Ende: {1, 2, 3, 4} → {2, 3, 4, 1}. Ergänzen Sie:",
R`void rotate(int[] arr) {
  int h = arr[__];
  for (int i = 0; i < arr.length __; i++)
    arr[i] = arr[__];
  arr[__] = h;
}`,[["0"],["-1","- 1"],["i+1","i + 1"],["arr.length-1","arr.length - 1"]],
"Das erste Element vorher in h sichern, sonst wird es überschrieben. Die Schleife darf nur bis zum vorletzten Index laufen, weil arr[i + 1] gelesen wird.",
{main:"void main() {\n  int[] a = {1, 2, 3, 4};\n  rotate(a);\n  IO.println(Arrays.toString(a));\n  int[] b = {5};\n  rotate(b);\n  IO.println(Arrays.toString(b));\n}"});
lu("callbyvalue",4,"Was ändert die Methode?","Gegeben ist folgende Methode. Geben Sie an, was das Programmstück ausgibt:",
R`void f(int[] a, int x) {
  a[1] = a[1] + x;
  x = x * 2;
  a = new int[] {9, 9};
  a[0] = 7;
}

int[] p = {1, 2};
int q = 3;
f(p, q);
IO.println(p[0]);   // gibt __ aus
IO.println(p[1]);   // gibt __ aus
IO.println(q);      // gibt __ aus`,[["1"],["5"],["3"]],
"a[1] = 2 + 3 ändert das Array des Aufrufers (p[1] = 5). Danach zeigt a auf ein neues Array – a[0] = 7 betrifft p nicht mehr. x ist eine Kopie, q bleibt 3.",{norun:true});
lu("trace",6,"Werte verfolgen","Was gibt folgendes Programmstück aus?",
R`int[] e = new int[] {4, 1, 6, 3};
int s = 0;
for (int i = 0; i < e.length; i++) {
  s = s + e[i];
  e[i] = s % 5;
}
IO.println(e[0]);   // gibt __ aus
IO.println(e[1]);   // gibt __ aus
IO.println(e[2]);   // gibt __ aus
IO.println(e[3]);   // gibt __ aus
IO.println(s);      // gibt __ aus`,[["4"],["0"],["1"],["4"],["14"]],
"s ist die laufende Summe: 4, 5, 11, 14. Jedes Element wird zum Rest bei Division durch 5: 4, 0, 1, 4.",{norun:true});
cd("countgreater",4,"countGreater","Schreiben Sie die Methode `countGreater`, die zählt, wie viele Elemente von arr größer als x sind.","",
"int countGreater(int[] arr, int x) {\n  \n}",
"int countGreater(int[] arr, int x) {\n  int n = 0;\n  for (int el : arr)\n    if (el > x)\n      n++;\n  return n;\n}",
"void main() {\n  IO.println(countGreater(new int[]{3, 8, 1, 9, 5}, 4));\n  IO.println(countGreater(new int[]{1, 2}, 5));\n  IO.println(countGreater(new int[]{}, 0));\n  IO.println(countGreater(new int[]{5, 5}, 4));\n}",
"Zähler mit 0 beginnen, bei jedem passenden Element erhöhen. Echt größer: >, nicht >=.");
cd("insert",6,"insertAt","Schreiben Sie die Methode `insertAt`, die ein **neues** Array liefert, in dem x an der Position pos eingefügt ist (0 <= pos <= arr.length). {1, 2, 3}, pos 1, x 9 → {1, 9, 2, 3}","",
"int[] insertAt(int[] arr, int pos, int x) {\n  \n}",
R`int[] insertAt(int[] arr, int pos, int x) {
  int[] r = new int[arr.length + 1];
  for (int i = 0; i < pos; i++)
    r[i] = arr[i];
  r[pos] = x;
  for (int i = pos; i < arr.length; i++)
    r[i + 1] = arr[i];
  return r;
}`,"void main() {\n  IO.println(Arrays.toString(insertAt(new int[]{1, 2, 3}, 1, 9)));\n  IO.println(Arrays.toString(insertAt(new int[]{1, 2, 3}, 0, 9)));\n  IO.println(Arrays.toString(insertAt(new int[]{1, 2, 3}, 3, 9)));\n  IO.println(Arrays.toString(insertAt(new int[]{}, 0, 4)));\n}",
"Bis pos unverändert kopieren, dann x, dann den Rest um eins nach hinten versetzt (r[i + 1] = arr[i]).");
cd("evenonly",6,"onlyEven","Schreiben Sie die Methode `onlyEven`, die ein neues Array mit genau den geraden Zahlen von arr (in derselben Reihenfolge) liefert. Das Ergebnis soll genau so lang sein wie nötig.","",
"int[] onlyEven(int[] arr) {\n  \n}",
R`int[] onlyEven(int[] arr) {
  int n = 0;
  for (int el : arr)
    if (el % 2 == 0)
      n++;
  int[] r = new int[n];
  int k = 0;
  for (int el : arr)
    if (el % 2 == 0) {
      r[k] = el;
      k++;
    }
  return r;
}`,"void main() {\n  IO.println(Arrays.toString(onlyEven(new int[]{1, 4, 7, 8, -2})));\n  IO.println(Arrays.toString(onlyEven(new int[]{1, 3})));\n  IO.println(Arrays.toString(onlyEven(new int[]{0})));\n}",
"Zwei Durchläufe: erst zählen (für die Länge), dann füllen. k zeigt auf den nächsten freien Platz im Ergebnis.");
mf("fehlerfrei",3,"Fehlerfreie Anweisungen","Die Variable ist so initialisiert: `int[] a = {4, 5, 6};`. Welche der folgenden Anweisungen können (jede für sich) fehlerfrei übersetzt und ausgeführt werden?","",
["a[a.length - 1] = 0;","a = new int[a.length + 1];","int x = a[3];","a.length = 5;","int[] b = a;\nb[0] = 1;","a[-1] = 2;"],[0,1,4],
"a[3] und a[-1]: Laufzeitfehler (Index außerhalb). a.length ist nicht änderbar – Compilerfehler. Ein neues, längeres Array zuweisen geht dagegen.",true);
mf("aussagen",2,"Arrays und Methoden","Welche Aussagen sind richtig?","",
["Wird ein Array an eine Methode übergeben, kann die Methode seine Elemente verändern.","Eine Methode kann die Länge eines übergebenen Arrays verändern.","Ein Parameter vom Typ int enthält eine Kopie des Werts des aktuellen Parameters.","return a; liefert eine Kopie des Arrays a.","Eine Methode kann ein neu erzeugtes Array zurückgeben."],[0,2,4],
"Übergeben wird der Zeiger: Elemente ändern geht, die Länge nicht. return a liefert ebenfalls nur den Zeiger, keine Kopie.");
au("vergleich",3,"== bei Arrays",R`int[] a = {1, 2, 3};
int[] b = a;
int[] c = {1, 2, 3};
IO.println((a == b) + " " + (a == c) + " " + Arrays.equals(a, c));`,"true false true",
"== vergleicht Zeiger: a und b zeigen auf dasselbe Array, c ist ein anderes Objekt. Arrays.equals vergleicht die Inhalte.");
au("rueckgabe",4,"Neues Array zurückgeben",R`int[] dbl(int[] a) {
  int[] r = new int[a.length];
  for (int i = 0; i < a.length; i++)
    r[i] = a[i] * 2;
  return r;
}

void main() {
  int[] x = {1, 2, 3};
  int[] y = dbl(x);
  y[0] = 100;
  IO.println(x[0] + y[1]);
}`,"5","dbl erzeugt ein neues Array – y[0] = 100 ändert x nicht. x[0] + y[1] = 1 + 4 = 5.",true);
gu("rueckliteral","int[] f() {\n  return {1, 2};\n}",false,"{1, 2} allein geht nur bei einer Deklaration. Richtig: return new int[]{1, 2};",true);
gu("param","void f(int[] a) {\n  a[0] = 1;\n}\n\nvoid main() {\n  f(new int[3]);\n}",true,"Ein neu erzeugtes Array darf direkt als aktueller Parameter übergeben werden.",true);

/* ================= Test 7: 2D-Arrays & Klassen mit Arrays ================= */
vb="07";
var SG=R`class StudentGrades {
  String[] courses;
  int[] grades;
}`;
lu("transpose",5,"Methode auf einer Matrix","Die Methode wird mit dem angegebenen Argument aufgerufen. Wie sieht das 2D-Array danach aus?",
R`void t(int[][] m) {
  for (int i = 0; i < m.length; i++)
    for (int j = 0; j < m[i].length; j++)
      if (j > i) {
        int h = m[i][j];
        m[i][j] = m[j][i];
        m[j][i] = h;
      }
}
// vorher:  [ 1 2 3 ]
//          [ 4 5 6 ]
//          [ 7 8 9 ]
// nachher:
[ __ __ __ ]
[ __ __ __ ]
[ __ __ __ ]`,[["1"],["4"],["7"],["2"],["5"],["8"],["3"],["6"],["9"]],
"Getauscht wird nur oberhalb der Diagonale (j > i) mit dem gespiegelten Element: Zeilen werden zu Spalten (Transponieren). Mit j != i würde jedes Paar zweimal getauscht – und alles bliebe gleich.",{norun:true});
lu("praefix",5,"Laufende Summe pro Zeile","Was steht nach dem Programmstück im Array m?",
R`int[][] m = {{1, 2, 3}, {0, -1, 4}};
for (int i = 0; i < m.length; i++)
  for (int j = 1; j < m[i].length; j++)
    m[i][j] = m[i][j] + m[i][j-1];
// m danach:
[ __ __ __ ]
[ __ __ __ ]`,[["1"],["3"],["6"],["0"],["-1"],["3"]],
"In jeder Zeile wird jedes Element zur Summe bis dorthin: 1, 1+2, 3+3 und 0, 0-1, -1+4.",{norun:true});
cd("colsums",5,"Spaltensummen","Schreiben Sie die Methode `colSums`, die für eine rechteckige Matrix (mindestens eine Zeile) ein Array mit den Summen jeder **Spalte** liefert.","",
"int[] colSums(int[][] m) {\n  \n}",
R`int[] colSums(int[][] m) {
  int[] s = new int[m[0].length];
  for (int i = 0; i < m.length; i++)
    for (int j = 0; j < m[i].length; j++)
      s[j] += m[i][j];
  return s;
}`,"void main() {\n  IO.println(Arrays.toString(colSums(new int[][]{{1, 2, 3}, {4, 5, 6}})));\n  IO.println(Arrays.toString(colSums(new int[][]{{7}, {-2}, {1}})));\n}",
"Ergebnislänge = Anzahl der Spalten = m[0].length. Jedes m[i][j] gehört zur Spalte j.");
cd("symm",5,"isSymmetric","Schreiben Sie die Methode `isSymmetric` für eine quadratische Matrix: true, wenn m[i][j] == m[j][i] für alle i, j gilt.","",
"boolean isSymmetric(int[][] m) {\n  \n}",
R`boolean isSymmetric(int[][] m) {
  for (int i = 0; i < m.length; i++)
    for (int j = 0; j < m.length; j++)
      if (m[i][j] != m[j][i])
        return false;
  return true;
}`,"void main() {\n  IO.println(isSymmetric(new int[][]{{1, 2}, {2, 5}}));\n  IO.println(isSymmetric(new int[][]{{1, 2}, {3, 1}}));\n  IO.println(isSymmetric(new int[][]{{4}}));\n  IO.println(isSymmetric(new int[][]{{1, 0, 7}, {0, 2, 3}, {7, 3, 1}}));\n}",
"Beim ersten Unterschied sofort false. true erst nach beiden Schleifen.");
lu("schnitt",5,"Notendurchschnitt","Ergänzen Sie die Methode, die den Durchschnitt aller Noten eines StudentGrades-Objekts liefert (mindestens eine Note):",
SG+R`

double average(StudentGrades s) {
  int sum = __;
  for (int g __ s.__)
    sum __ g;
  return (__) sum / s.grades.__;
}`,[["0"],[":"],["grades"],["+="],["double"],["length"]],
"for-each über das Array-Attribut s.grades. Ohne den Cast wäre die Division ganzzahlig. length ist bei Arrays ein Attribut (ohne Klammern).",
{main:"void main() {\n  StudentGrades s = new StudentGrades();\n  s.grades = new int[]{1, 2, 2};\n  IO.println(average(s));\n  s.grades = new int[]{4};\n  IO.println(average(s));\n}"});
cd("gradeof",5,"gradeOf","Schreiben Sie die Methode `gradeOf`, die die Note der Lehrveranstaltung course liefert (courses[i] gehört zu grades[i]). Gibt es die LV nicht, ist -1 zurückzugeben.",SG,
"int gradeOf(StudentGrades s, String course) {\n  \n}",
R`int gradeOf(StudentGrades s, String course) {
  for (int i = 0; i < s.courses.length; i++)
    if (s.courses[i].equals(course))
      return s.grades[i];
  return -1;
}`,SG+R`

void main() {
  StudentGrades s = new StudentGrades();
  s.courses = new String[]{"EP", "DR", "FS"};
  s.grades = new int[]{2, 1, 4};
  IO.println(gradeOf(s, "DR"));
  IO.println(gradeOf(s, "FS"));
  IO.println(gradeOf(s, "Mathe"));
}`,"Mit Index-Schleife, weil derselbe Index in beiden Arrays gebraucht wird. Strings mit equals vergleichen.");
cd("failed",4,"countFailed","Schreiben Sie die Methode `countFailed`, die zählt, wie viele Noten eine 5 sind.",SG,
"int countFailed(StudentGrades s) {\n  \n}",
"int countFailed(StudentGrades s) {\n  int n = 0;\n  for (int g : s.grades)\n    if (g == 5)\n      n++;\n  return n;\n}",
SG+"\n\nvoid main() {\n  StudentGrades s = new StudentGrades();\n  s.grades = new int[]{5, 2, 5, 1};\n  IO.println(countFailed(s));\n  s.grades = new int[]{};\n  IO.println(countFailed(s));\n}",
"Lesen geht mit for-each problemlos.");
mf("fehler",4,"Codestücke mit Fehlern","Gegeben ist die Klasse `StudentGrades` mit `String[] courses` und `int[] grades`. Markieren Sie jedes Codestück, das zumindest einen Fehler enthält (Syntaxfehler, Laufzeitfehler, logischer Fehler).","",
["int[][] m = new int[3][];\nm[0][0] = 1;","int[][] m = {{1, 2}, {3}};\nIO.println(m[1].length);","int[][] m = new int[2][2];\nfor (int i = 0; i <= m.length; i++)\n  m[i][0] = 1;","StudentGrades s = new StudentGrades();\ns.grades[0] = 1;","StudentGrades s = new StudentGrades();\ns.grades = new int[] {1, 2};\nIO.println(s.grades.length);","// alle Noten verdoppeln\nfor (int g : s.grades)\n  g = g * 2;"],[0,2,3,5],
"1: Die Zeilen sind noch null (NullPointerException). 3: <= läuft bis i = 2 (Index außerhalb). 4: grades ist null, solange kein Array zugewiesen wurde. 6: for-each ändert nur die Kopie g (logischer Fehler).",true);
au("jagged",4,"Verschieden lange Zeilen",R`int[][] v = new int[3][];
for (int i = 0; i < v.length; i++)
  v[i] = new int[i + 1];
v[2][1] = 5;
int s = 0;
for (int[] z : v)
  s += z.length;
IO.println(s + v[2][1]);`,"11","Zeilenlängen 1, 2, 3 – zusammen 6. Dazu v[2][1] = 5: 11.");
au("objarray",4,"Array von Objekten",R`class P {
  int x;
}

void main() {
  P[] ps = new P[3];
  ps[0] = new P();
  ps[1] = ps[0];
  ps[1].x = 4;
  ps[2] = new P();
  ps[2].x = ps[0].x + 1;
  IO.println(ps[0].x + ps[2].x);
}`,"9","ps[0] und ps[1] zeigen auf dasselbe Objekt (x = 4). ps[2] ist ein neues Objekt mit 5. 4 + 5 = 9.",true);
gu("lit2d","int[][] m = {{1, 2}, {3}};",true,"Zeilen dürfen verschieden lang sein – auch bei der Initialisierung mit Werten.");
gu("new2d","int[][] m = new int[][3];",false,"Die erste Dimension (Zeilenanzahl) muss angegeben werden: new int[3][] geht, new int[][3] nicht.");
lu("maxrow",5,"Zeile mit der größten Summe","Die Methode soll den Index der Zeile mit der größten Summe liefern (m hat mindestens eine Zeile). Ergänzen Sie:",
R`int maxRow(int[][] m) {
  int best = 0, bestSum = 0;
  for (int i = 0; i < m.__; i++) {
    int sum = 0;
    for (int x : m[__])
      sum += x;
    if (i == 0 || sum __ bestSum) {
      best = __;
      bestSum = __;
    }
  }
  return best;
}`,[["length"],["i"],[">"],["i"],["sum"]],
"m[i] ist die Zeile i – ein int-Array, das man mit for-each durchläuft. i == 0 sorgt dafür, dass die erste Zeile immer als Startwert dient (auch bei negativen Summen).",
{main:"void main() {\n  IO.println(maxRow(new int[][]{{1, 2}, {5, 1}, {0}}));\n  IO.println(maxRow(new int[][]{{-3}, {-1, -1}, {-4}}));\n  IO.println(maxRow(new int[][]{{7}}));\n}"});
mf("nullsetzen",3,"Alle Elemente auf 0","Welche Codestücke setzen alle Elemente des Arrays a auf 0?","",
["for (int i = 0; i < a.length; i++)\n  a[i] = 0;","for (int el : a)\n  el = 0;","Arrays.fill(a, 0);","for (int i = 0; i < a.length; i++) {\n  int el = a[i];\n  el = 0;\n}"],[0,2],
"Nur Zuweisungen an a[i] ändern das Array. el ist in beiden falschen Varianten eine Kopie des Elements.",true);

/* ================= Test 8: Vererbung ================= */
vb="08";
var PERS=R`class Person {
  private String name;
  private int alter;

  public Person(String name, int alter) {
    this.name = name;
    this.alter = alter;
  }

  public String getName() {
    return name;
  }

  public int getAlter() {
    return alter;
  }

  public String toString() {
    return name + " (" + alter + ")";
  }
}`;
var STUD=R`class Student extends Person {
  private int matNr;

  public Student(String name, int alter, int matNr) {
    super(name, alter);
    this.matNr = matNr;
  }

  public int getMatNr() {
    return matNr;
  }

  public String toString() {
    return super.toString() + " #" + matNr;
  }
}`;
mf("aussagen",2,"Aussagen zur Vererbung","Welche Aussagen sind für Java richtig?","",
["Mit super(...) wird im Konstruktor der Konstruktor der Oberklasse aufgerufen.","Eine Unterklasse kann direkt auf private Instanzvariablen der Oberklasse zugreifen.","Eine Klasse kann von mehreren Klassen erben (class C extends A, B).","Eine Variable vom Typ der Oberklasse kann auf ein Objekt der Unterklasse zeigen.","Überschreibt eine Unterklasse toString, wird bei println trotzdem die toString der Oberklasse verwendet.","Eine Unterklasse erbt die Methoden der Oberklasse."],[0,3,5],
"private bleibt privat – die Unterklasse braucht Getter. Java erlaubt nur eine Oberklasse. println ruft die toString des tatsächlichen Objekts auf (dynamisches Binden).");
lu("ausgabe",5,"toString und super","Es sind die Klassen Person und Student gegeben. Was gibt das Codestück aus?",
PERS+"\n\n"+STUD+R`

Person p1 = new Person("Ana", 20);
Person p2 = new Student("Ben", 22, 1234);
IO.println(p1);             // gibt __ aus
IO.println(p2);             // gibt __ aus
IO.println(p2.getName());   // gibt __ aus`,[["Ana (20)"],["Ben (22) #1234"],["Ben"]],
"p2 ist ein Student: seine toString ruft super.toString() auf und hängt die Matrikelnummer an. getName ist geerbt.",{norun:true});
lu("konstruktor",5,"Unterklasse ergänzen","Ergänzen Sie die Unterklasse von Person (Klasse Person wie gewohnt: private name/alter, Konstruktor Person(String name, int alter), Getter, toString):",
R`class Student __ Person {
  private int matNr;

  public Student(String name, int alter, int matNr) {
    __(name, __);
    this.__ = matNr;
  }

  public int getMatNr() {
    __ matNr;
  }
}`,[["extends"],["super"],["alter"],["matNr"],["return"]],
"extends für die Oberklasse, super(...) ruft ihren Konstruktor auf (als erste Anweisung). this.matNr unterscheidet das Attribut vom gleichnamigen Parameter.",
{wrap:PERS+"\n\n@@\n\nvoid main() {\n  Student s = new Student(\"Ben\", 22, 1234);\n  IO.println(s.getName() + \" \" + s.getAlter() + \" \" + s.getMatNr());\n  IO.println(s);\n}"});
var KONTO=R`class Konto {
  private double stand;

  public void einzahlen(double betrag) {
    stand = stand + betrag;
  }

  public double getStand() {
    return stand;
  }
}`;
cd("verzinsen",5,"Sparkonto.verzinsen","Die Klasse Sparkonto erbt von Konto (stand ist private). Schreiben Sie die Methode `verzinsen()`, die die Zinsen (stand · zinssatz / 100) auf das Konto einzahlt.",KONTO,
R`class Sparkonto extends Konto {
  private double zinssatz;

  public Sparkonto(double zinssatz) {
    this.zinssatz = zinssatz;
  }

  public void verzinsen() {

  }
}`,R`class Sparkonto extends Konto {
  private double zinssatz;

  public Sparkonto(double zinssatz) {
    this.zinssatz = zinssatz;
  }

  public void verzinsen() {
    einzahlen(getStand() * zinssatz / 100);
  }
}`,KONTO+R`

void main() {
  Sparkonto s = new Sparkonto(2);
  s.einzahlen(500);
  s.verzinsen();
  IO.println(s.getStand());
  s.verzinsen();
  IO.println(s.getStand());
}`,"stand ist in Konto private – die Unterklasse kommt nur über die geerbten Methoden getStand() und einzahlen() daran.");
var PL=R`class PersonList {
  private Person[] list;

  public PersonList(int c) {
    list = new Person[c];
  }
`;
cd("add",5,"PersonList.add","Die Klasse PersonList verwaltet Person-Objekte (und Objekte von Unterklassen). Schreiben Sie `add`: p wird an die erste freie Stelle (null) gesetzt und true zurückgegeben. Ist kein Platz frei, wird false zurückgegeben.",PERS,
PL+"\n  public boolean add(Person p) {\n    \n  }\n}",
PL+"\n  public boolean add(Person p) {\n    for (int i = 0; i < list.length; i++)\n      if (list[i] == null) {\n        list[i] = p;\n        return true;\n      }\n    return false;\n  }\n}",
PERS+"\n\n"+STUD+R`

void main() {
  PersonList l = new PersonList(2);
  IO.println(l.add(new Person("Ana", 20)));
  IO.println(l.add(new Student("Ben", 22, 1234)));
  IO.println(l.add(new Person("Cem", 30)));
}`,"Die erste freie Stelle suchen und sofort mit return true aufhören – sonst würde p in alle freien Plätze geschrieben. Erst nach der Schleife false.");
cd("oldest",6,"PersonList.oldest","Schreiben Sie für PersonList die Methode `oldest`, die die älteste Person in der Liste liefert. Leere Plätze (null) sind zu überspringen; ist die Liste leer, wird null geliefert.",PERS,
PL+"\n  public void set(int i, Person p) {\n    list[i] = p;\n  }\n\n  public Person oldest() {\n    \n  }\n}",
PL+"\n  public void set(int i, Person p) {\n    list[i] = p;\n  }\n\n  public Person oldest() {\n    Person best = null;\n    for (Person p : list)\n      if (p != null && (best == null || p.getAlter() > best.getAlter()))\n        best = p;\n    return best;\n  }\n}",
PERS+"\n\n"+STUD+R`

void main() {
  PersonList l = new PersonList(4);
  IO.println(l.oldest());
  l.set(1, new Person("Ana", 20));
  l.set(3, new Student("Ben", 22, 1234));
  IO.println(l.oldest());
  l.set(0, new Person("Cem", 30));
  IO.println(l.oldest());
}`,"best beginnt mit null. Ein Platz zählt nur, wenn er nicht null ist (sonst NullPointerException bei getAlter). Das Alter ist private – also getAlter() verwenden.");
gu("privat",PERS+R`

class Student extends Person {
  public Student(String name, int alter) {
    super(name, alter);
  }

  public String gruss() {
    return "Hallo " + name;
  }
}

void main() {
}`,false,"name ist in Person private – auch die Unterklasse darf nicht direkt darauf zugreifen. Richtig: getName().",true);
gu("statisch",PERS+"\n\n"+STUD+R`

void main() {
  Person p = new Student("Ben", 22, 1234);
  IO.println(p.getMatNr());
}`,false,"Der Compiler schaut auf den Typ der Variablen: Person hat kein getMatNr. Es ginge mit einem Cast: ((Student) p).getMatNr().",true);
gu("upcast",PERS+"\n\n"+STUD+R`

void main() {
  Person p = new Student("Ben", 22, 1234);
  IO.println(p.getAlter());
}`,true,"Ein Student ist eine Person – die Zuweisung an eine Person-Variable ist erlaubt, und getAlter ist geerbt.",true);
gu("downcast",PERS+"\n\n"+STUD+R`

void main() {
  Student s = new Person("Ana", 20);
}`,false,"Eine Person ist nicht unbedingt ein Student – diese Richtung erlaubt der Compiler nicht.",true);
au("binden",4,"Dynamisches Binden",R`class A {
  String f() {
    return "A";
  }

  String g() {
    return f() + "!";
  }
}

class B extends A {
  String f() {
    return "B";
  }
}

void main() {
  A x = new B();
  IO.println(x.g() + new A().g());
}`,"B!A!","g ist geerbt, ruft aber f des tatsächlichen Objekts auf: bei einem B-Objekt das überschriebene f → B!. Beim A-Objekt A!.",true);
au("superwert",4,"super in überschriebener Methode",R`class A {
  int wert() {
    return 2;
  }
}

class B extends A {
  int wert() {
    return super.wert() * 5;
  }
}

void main() {
  A[] arr = {new A(), new B(), new A()};
  int s = 0;
  for (A a : arr)
    s += a.wert();
  IO.println(s);
}`,"14","Für das B-Objekt wird die überschriebene wert aufgerufen: super.wert() · 5 = 10. Zusammen 2 + 10 + 2 = 14.",true);
mf("aufrufe",3,"Gültige Aufrufe","Gegeben sind `Person p = new Student(\"Ben\", 22, 1234);` und `Student s = new Student(\"Cem\", 21, 99);` (Klassen wie oben). Welche Aufrufe übersetzt der Compiler?","",
["p.getName()","p.getMatNr()","s.getName()","s.getMatNr()","((Student) p).getMatNr()"],[0,2,3,4],
"Entscheidend ist der Typ der Variablen: Über p (Typ Person) sind nur Person-Methoden aufrufbar – außer nach einem Cast auf Student.",true);
F.forEach(function(q){if(q.vb==="08")q.vbhinweis="Vererbung"});
})();
