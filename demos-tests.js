/* Durchklick-Programme zu den Fragen der Wochentests 6, 7, 8.
   LTDEMO[id] = {t: kurzer Satz, was das Beispiel zeigt, c: ganzes Java-Programm}.
   Läuft mit mini-java (MJ.run … trace) im Schritt-Player (abPlayerHTML/abPlayer aus index.html).
   Alle Ausgaben mit echtem Java 25 verglichen. Nach schritte-tests.js laden. */
(function(){
if(!window.LTF||!window.MJ) return;
var R=String.raw;
var PERSON=R`class Person {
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
}
`;
var STUDENT=R`
class Student extends Person {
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
}
`;
var ROOM=R`class Room {
  private String name;
  private int seats;

  public Room(String name, int c) {
    this.name = name;
    this.seats = c;
  }

  public int getSeats() {
    return seats;
  }

  public String toString() {
    return name + "/" + seats;
  }
}
`;
var LECT=R`
class LectureRoom extends Room {
  private boolean projector;

  public LectureRoom(String name, int c, boolean p) {
    super(name, c);
    projector = p;
  }

  public String toString() {
    String s;
    if (projector)
      s = "+B";
    else
      s = "-B";
    return super.toString() + "/" + s;
  }
`;
var SG=R`class StudentGrades {
  String[] courses;
  int[] grades;
}
`;

var D={
/* ---------- Test 6 ---------- */
mt06_removelast:{t:"removeLast mit {5, 6, 7}: Achte darauf, dass die Schleife bei i = 2 aufhört.",c:R`int[] removeLast(int[] arr) {
  int[] r = new int[arr.length - 1];
  for (int i = 0; i < arr.length - 1; i++)
    r[i] = arr[i];
  return r;
}

void main() {
  int[] a = {5, 6, 7};
  int[] b = removeLast(a);
  IO.println(Arrays.toString(b));
}`},
mt06_setzero:{t:"Schau im Variablen-Fenster: a und c zeigen auf dasselbe Array, b ist eine eigene Kopie.",c:R`void setZero(int[] a, int b) {
  a[0] = 0;
  b = 0;
}

void main() {
  int[] c = new int[] {2, 3};
  int d = 4;
  setZero(c, d);
  IO.println(c[0]);
  IO.println(d);
}`},
mt06_rest:{t:"Verfolge e und f in jedem Durchlauf. f wird in den nächsten Durchlauf mitgenommen.",c:R`void main() {
  int[] e = new int[] {3, 5, 3, 2};
  int f = 0;
  for (int i = 0; i < e.length; i++) {
    e[i] = e[i] + f;
    f = e[i] % 2;
    e[i] = e[i] - f;
  }
  IO.println(Arrays.toString(e));
  IO.println(f);
}`},
vb06_append:{t:"append({1, 2}, 9): Das neue Array ist um 1 länger, und x landet auf r[arr.length].",c:R`int[] append(int[] arr, int x) {
  int[] r = new int[arr.length + 1];
  for (int i = 0; i < arr.length; i++)
    r[i] = arr[i];
  r[arr.length] = x;
  return r;
}

void main() {
  int[] a = {1, 2};
  IO.println(Arrays.toString(append(a, 9)));
}`},
vb06_removefirst:{t:"removeFirst({1, 2, 3, 4}): Jedes Element rückt einen Platz nach vorne (r[i - 1]).",c:R`int[] removeFirst(int[] arr) {
  int[] r = new int[arr.length - 1];
  for (int i = 1; i < arr.length; i++)
    r[i - 1] = arr[i];
  return r;
}

void main() {
  int[] a = {1, 2, 3, 4};
  IO.println(Arrays.toString(removeFirst(a)));
}`},
vb06_rotate:{t:"rotate({1, 2, 3, 4}): h rettet das erste Element, dann rückt alles nach links.",c:R`void rotate(int[] arr) {
  int h = arr[0];
  for (int i = 0; i < arr.length - 1; i++)
    arr[i] = arr[i + 1];
  arr[arr.length - 1] = h;
}

void main() {
  int[] a = {1, 2, 3, 4};
  rotate(a);
  IO.println(Arrays.toString(a));
}`},
vb06_callbyvalue:{t:"Achte auf die Zeile a = new int[] {9, 9}: Ab da zeigt a auf ein anderes Array als p.",c:R`void f(int[] a, int x) {
  a[1] = a[1] + x;
  x = x * 2;
  a = new int[] {9, 9};
  a[0] = 7;
}

void main() {
  int[] p = {1, 2};
  int q = 3;
  f(p, q);
  IO.println(p[0]);
  IO.println(p[1]);
  IO.println(q);
}`},
vb06_trace:{t:"Laufende Summe s: zuerst s erhöhen, dann e[i] durch den Rest ersetzen.",c:R`void main() {
  int[] e = new int[] {4, 1, 6, 3};
  int s = 0;
  for (int i = 0; i < e.length; i++) {
    s = s + e[i];
    e[i] = s % 5;
  }
  IO.println(Arrays.toString(e));
  IO.println(s);
}`},
vb06_countgreater:{t:"Zählmuster mit {3, 8, 1, 9, 5} und x = 4: n wächst nur bei 8, 9 und 5.",c:R`int countGreater(int[] arr, int x) {
  int n = 0;
  for (int el : arr)
    if (el > x)
      n++;
  return n;
}

void main() {
  int[] a = {3, 8, 1, 9, 5};
  IO.println(countGreater(a, 4));
}`},
vb06_insert:{t:"insertAt({1, 2, 3}, 1, 9): erst unverändert kopieren, dann x, dann um eins versetzt.",c:R`int[] insertAt(int[] arr, int pos, int x) {
  int[] r = new int[arr.length + 1];
  for (int i = 0; i < pos; i++)
    r[i] = arr[i];
  r[pos] = x;
  for (int i = pos; i < arr.length; i++)
    r[i + 1] = arr[i];
  return r;
}

void main() {
  int[] a = {1, 2, 3};
  IO.println(Arrays.toString(insertAt(a, 1, 9)));
}`},
vb06_evenonly:{t:"onlyEven({3, 4, 7, 8}): Durchlauf 1 zählt, Durchlauf 2 füllt mit k.",c:R`int[] onlyEven(int[] arr) {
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
}

void main() {
  int[] a = {3, 4, 7, 8};
  IO.println(Arrays.toString(onlyEven(a)));
}`},
vb06_fehlerfrei:{t:"Die drei gültigen Anweisungen laufen durch. Danach a[3] auf einem Array der Länge 3 führt zum Absturz.",c:R`void main() {
  int[] a = {4, 5, 6};
  a[a.length - 1] = 0;
  int[] b = a;
  b[0] = 1;
  IO.println(Arrays.toString(a));
  a = new int[] {4, 5, 6};
  int x = a[3];
}`},
vb06_aussagen:{t:"Die Methode ändert ein Element (wirkt draußen), aber ein neues Array in der Methode ändert die Länge draußen nicht.",c:R`void aendern(int[] a) {
  a[0] = 99;
  a = new int[5];
}

int[] neu() {
  return new int[] {7, 8};
}

void main() {
  int[] x = {1, 2, 3};
  aendern(x);
  IO.println(x[0] + " " + x.length);
  int[] y = neu();
  IO.println(y.length);
}`},
vb06_vergleich:{t:"b = a legt kein neues Array an, c schon.",c:R`void main() {
  int[] a = {1, 2, 3};
  int[] b = a;
  int[] c = {1, 2, 3};
  IO.println((a == b) + " " + (a == c) + " " + Arrays.equals(a, c));
}`},
vb06_rueckgabe:{t:"dbl erzeugt ein neues Array r. y zeigt darauf, x bleibt unverändert.",c:R`int[] dbl(int[] a) {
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
}`},
vb06_rueckliteral:{t:"So ist es richtig: return new int[] {1, 2}; (nur {1, 2} kompiliert nicht).",c:R`int[] f() {
  return new int[] {1, 2};
}

void main() {
  int[] a = f();
  IO.println(Arrays.toString(a));
}`},
vb06_param:{t:"Das neue Array wird direkt übergeben, und f darf es verändern.",c:R`void f(int[] a) {
  a[0] = 1;
  IO.println(Arrays.toString(a));
}

void main() {
  f(new int[3]);
}`},

/* ---------- Test 7 ---------- */
mt07_transform:{t:"Beobachte: Nur bei i == j (Hauptdiagonale) oder i + j == 3 (Nebendiagonale) passiert etwas.",c:R`void transform(int[][] m) {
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

void main() {
  int[][] m = {{7, -3, 1, 6}, {2, -2, 9, -5}, {0, 1, 0, 3}, {1, 4, 7, -1}};
  transform(m);
  for (int[] z : m)
    IO.println(Arrays.toString(z));
}`},
mt07_checkcourses:{t:"Für jede LV von stud1 wird in stud2 gesucht. \"Bio\" wird nicht gefunden, also kommt false heraus.",c:SG+R`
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
}

void main() {
  StudentGrades a = new StudentGrades();
  a.courses = new String[] {"Mathe", "Bio"};
  StudentGrades b = new StudentGrades();
  b.courses = new String[] {"Mathe", "Info"};
  IO.println(checkCourses(a, b));
}`},
mt07_fehler:{t:"Stück 4 (for-each) ändert nichts. Die richtige Version mit Index setzt wirklich alles auf 0.",c:SG+R`
void resetFalsch(StudentGrades s) {
  for (int grade : s.grades) {
    grade = 0;
  }
}

void resetRichtig(StudentGrades s) {
  for (int i = 0; i < s.grades.length; i++) {
    s.grades[i] = 0;
  }
}

void main() {
  StudentGrades s = new StudentGrades();
  s.grades = new int[] {2, 4};
  resetFalsch(s);
  IO.println(Arrays.toString(s.grades));
  resetRichtig(s);
  IO.println(Arrays.toString(s.grades));
}`},
vb07_transpose:{t:"Getauscht wird nur, wenn j > i (oberhalb der Diagonale). Jedes Paar genau einmal.",c:R`void t(int[][] m) {
  for (int i = 0; i < m.length; i++)
    for (int j = 0; j < m[i].length; j++)
      if (j > i) {
        int h = m[i][j];
        m[i][j] = m[j][i];
        m[j][i] = h;
      }
}

void main() {
  int[][] m = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
  t(m);
  for (int[] z : m)
    IO.println(Arrays.toString(z));
}`},
vb07_praefix:{t:"Der linke Nachbar ist schon die Summe bis dahin.",c:R`void main() {
  int[][] m = {{1, 2, 3}, {0, -1, 4}};
  for (int i = 0; i < m.length; i++)
    for (int j = 1; j < m[i].length; j++)
      m[i][j] = m[i][j] + m[i][j-1];
  for (int[] z : m)
    IO.println(Arrays.toString(z));
}`},
vb07_colsums:{t:"Jedes m[i][j] kommt in den Topf s[j] seiner Spalte.",c:R`int[] colSums(int[][] m) {
  int[] s = new int[m[0].length];
  for (int i = 0; i < m.length; i++)
    for (int j = 0; j < m[i].length; j++)
      s[j] += m[i][j];
  return s;
}

void main() {
  int[][] m = {{1, 2}, {3, 4}};
  IO.println(Arrays.toString(colSums(m)));
}`},
vb07_symm:{t:"Erste Matrix: alles gleich, also true erst ganz am Ende. Zweite: beim ersten Unterschied sofort false.",c:R`boolean isSymmetric(int[][] m) {
  for (int i = 0; i < m.length; i++)
    for (int j = 0; j < m.length; j++)
      if (m[i][j] != m[j][i])
        return false;
  return true;
}

void main() {
  IO.println(isSymmetric(new int[][] {{1, 2}, {2, 1}}));
  IO.println(isSymmetric(new int[][] {{1, 2}, {3, 1}}));
}`},
vb07_schnitt:{t:"Summe 7, Anzahl 2. Erst der Cast (double) macht daraus 3.5 statt 3.",c:SG+R`
double average(StudentGrades s) {
  int sum = 0;
  for (int g : s.grades)
    sum += g;
  return (double) sum / s.grades.length;
}

void main() {
  StudentGrades s = new StudentGrades();
  s.grades = new int[] {3, 4};
  IO.println(average(s));
}`},
vb07_gradeof:{t:"Derselbe Index i für courses und grades.",c:SG+R`
int gradeOf(StudentGrades s, String course) {
  for (int i = 0; i < s.courses.length; i++)
    if (s.courses[i].equals(course))
      return s.grades[i];
  return -1;
}

void main() {
  StudentGrades s = new StudentGrades();
  s.courses = new String[] {"Mathe", "Info"};
  s.grades = new int[] {2, 1};
  IO.println(gradeOf(s, "Info"));
  IO.println(gradeOf(s, "Bio"));
}`},
vb07_failed:{t:"Zählmuster über s.grades: n wächst bei jeder 5.",c:SG+R`
int countFailed(StudentGrades s) {
  int n = 0;
  for (int g : s.grades)
    if (g == 5)
      n++;
  return n;
}

void main() {
  StudentGrades s = new StudentGrades();
  s.grades = new int[] {5, 2, 5};
  IO.println(countFailed(s));
}`},
vb07_fehler:{t:"new int[2][] legt nur die Zeilen-Plätze an (null). Zeile 0 bekommt ein Array, Zeile 1 nicht, darum Absturz.",c:R`void main() {
  int[][] m = new int[2][];
  m[0] = new int[2];
  m[0][0] = 1;
  IO.println(Arrays.toString(m[0]));
  m[1][0] = 1;
}`},
vb07_jagged:{t:"Zeile i bekommt die Länge i + 1. for-each über v liefert ganze Zeilen.",c:R`void main() {
  int[][] v = new int[3][];
  for (int i = 0; i < v.length; i++)
    v[i] = new int[i + 1];
  v[2][1] = 5;
  int s = 0;
  for (int[] z : v)
    s += z.length;
  IO.println(s + v[2][1]);
}`},
vb07_objarray:{t:"ps[1] = ps[0] kopiert nur den Zeiger: Beide Plätze zeigen auf dasselbe Objekt.",c:R`class P {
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
}`},
vb07_lit2d:{t:"Zeile 0 hat 2 Elemente, Zeile 1 hat 1.",c:R`void main() {
  int[][] m = {{1, 2}, {3}};
  IO.println(m.length);
  IO.println(m[0].length);
  IO.println(m[1].length);
}`},
vb07_new2d:{t:"So geht es richtig: zuerst die Zeilenanzahl, die Zeilen selbst später.",c:R`void main() {
  int[][] m = new int[3][];
  for (int i = 0; i < m.length; i++)
    m[i] = new int[2];
  IO.println(m.length + " Zeilen mit je " + m[0].length);
}`},
vb07_maxrow:{t:"Alle Summen sind negativ, darum ist i == 0 wichtig: Die erste Zeile ist der Startwert.",c:R`int maxRow(int[][] m) {
  int best = 0, bestSum = 0;
  for (int i = 0; i < m.length; i++) {
    int sum = 0;
    for (int x : m[i])
      sum += x;
    if (i == 0 || sum > bestSum) {
      best = i;
      bestSum = sum;
    }
  }
  return best;
}

void main() {
  int[][] m = {{-5, -1}, {-2, 0}, {-9}};
  IO.println(maxRow(m));
}`},
vb07_nullsetzen:{t:"Bei for-each ändert sich nur el, bei a[i] = 0 wirklich das Array.",c:R`void main() {
  int[] a = {3, 4};
  for (int el : a)
    el = 0;
  IO.println(Arrays.toString(a));
  for (int i = 0; i < a.length; i++)
    a[i] = 0;
  IO.println(Arrays.toString(a));
}`},

/* ---------- Test 8 ---------- */
mt08_vererbung:{t:"Student deklariert name und alter nicht noch einmal und hat sie trotzdem (geerbt).",c:PERSON+STUDENT+R`
void main() {
  Student s = new Student("Ben", 22, 1234);
  IO.println(s.getName());
  IO.println(s.getAlter());
}`},
mt08_rooms:{t:"Bei r2 springt println in die toString von LectureRoom, und die ruft super.toString() auf.",c:ROOM+LECT+R`}

void main() {
  Room r1 = new Room("Aula", 500);
  Room r2 = new LectureRoom("T01", 120, true);
  IO.println(r1);
  IO.println(r2);
}`},
mt08_reduced:{t:"getSeats() liefert 120, dann zuerst · 25 und erst danach / 100.",c:ROOM+LECT+R`
  public int reducedSeats() {
    return getSeats() * 25 / 100;
  }
}

void main() {
  LectureRoom r = new LectureRoom("T01", 120, true);
  IO.println(r.reducedSeats());
}`},
mt08_delete:{t:"Erst prüfen, dann merken, dann auf null setzen, dann zurückgeben.",c:ROOM+R`
class RoomList {
  private Room[] list;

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
}

void main() {
  RoomList l = new RoomList(2);
  l.set(0, new Room("Aula", 500));
  IO.println(l.delete(0));
  IO.println(l.delete(0));
  IO.println(l.delete(5));
}`},
vb08_aussagen:{t:"super(...) ruft den Person-Konstruktor. Die Person-Variable p zeigt auf einen Student, und println nimmt dessen toString.",c:PERSON+STUDENT+R`
void main() {
  Person p = new Student("Ben", 22, 1234);
  IO.println(p);
  IO.println(p.getName());
}`},
vb08_ausgabe:{t:"p1 ist eine Person, p2 ein Student. Achte darauf, welche toString jeweils läuft.",c:PERSON+STUDENT+R`
void main() {
  Person p1 = new Person("Ana", 20);
  Person p2 = new Student("Ben", 22, 1234);
  IO.println(p1);
  IO.println(p2);
  IO.println(p2.getName());
}`},
vb08_konstruktor:{t:"new Student(…) läuft zuerst in super(name, alter), also in den Person-Konstruktor, dann zurück zu this.matNr.",c:PERSON+STUDENT+R`
void main() {
  Student s = new Student("Cem", 21, 99);
  IO.println(s.getName() + " " + s.getMatNr());
}`},
vb08_verzinsen:{t:"verzinsen benutzt die geerbten Methoden getStand() und einzahlen().",c:R`class Konto {
  private double stand;

  public void einzahlen(double betrag) {
    stand = stand + betrag;
  }

  public double getStand() {
    return stand;
  }
}

class Sparkonto extends Konto {
  private double zinssatz;

  public Sparkonto(double zinssatz) {
    this.zinssatz = zinssatz;
  }

  public void verzinsen() {
    einzahlen(getStand() * zinssatz / 100);
  }
}

void main() {
  Sparkonto k = new Sparkonto(2.0);
  k.einzahlen(100);
  k.verzinsen();
  IO.println(k.getStand());
}`},
vb08_add:{t:"Liste mit 2 Plätzen: zweimal Platz gefunden, beim dritten Mal ist alles voll, also false.",c:PERSON+R`
class PersonList {
  private Person[] list;

  public PersonList(int c) {
    list = new Person[c];
  }

  public boolean add(Person p) {
    for (int i = 0; i < list.length; i++)
      if (list[i] == null) {
        list[i] = p;
        return true;
      }
    return false;
  }
}

void main() {
  PersonList l = new PersonList(2);
  IO.println(l.add(new Person("Ana", 20)));
  IO.println(l.add(new Person("Ben", 22)));
  IO.println(l.add(new Person("Cem", 21)));
}`},
vb08_oldest:{t:"Platz 0 ist leer (null) und wird übersprungen. best beginnt bei null.",c:PERSON+R`
class PersonList {
  private Person[] list;

  public PersonList(int c) {
    list = new Person[c];
  }

  public void set(int i, Person p) {
    list[i] = p;
  }

  public Person oldest() {
    Person best = null;
    for (Person p : list)
      if (p != null && (best == null || p.getAlter() > best.getAlter()))
        best = p;
    return best;
  }
}

void main() {
  PersonList l = new PersonList(3);
  l.set(1, new Person("Ana", 20));
  l.set(2, new Person("Ben", 22));
  IO.println(l.oldest());
}`},
vb08_privat:{t:"Die richtige Version: Student kommt über getName() an den privaten Namen.",c:PERSON+R`
class Student extends Person {
  public Student(String name, int alter) {
    super(name, alter);
  }

  public String gruss() {
    return "Hallo " + getName();
  }
}

void main() {
  Student s = new Student("Ben", 22);
  IO.println(s.gruss());
}`},
vb08_statisch:{t:"Die richtige Version mit Cast: ((Student) p) sagt dem Compiler, dass p ein Student ist.",c:PERSON+STUDENT+R`
void main() {
  Person p = new Student("Ben", 22, 1234);
  IO.println(((Student) p).getMatNr());
}`},
vb08_upcast:{t:"Eine Person-Variable zeigt auf einen Student, und getAlter ist geerbt.",c:PERSON+STUDENT+R`
void main() {
  Person p = new Student("Ben", 22, 1234);
  IO.println(p.getAlter());
}`},
vb08_downcast:{t:"Erlaubt ist nur die andere Richtung: Person-Variable = Student-Objekt.",c:PERSON+STUDENT+R`
void main() {
  Person p = new Student("Ana", 20, 7);
  IO.println(p);
}`},
vb08_binden:{t:"x.g() läuft in A.g, aber das f() darin springt zu B.f, weil das Objekt ein B ist.",c:R`class A {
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
}`},
vb08_superwert:{t:"Beim zweiten Element (ein B) springt a.wert() in B.wert, und das ruft super.wert().",c:R`class A {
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
}`},
vb08_aufrufe:{t:"Alle erlaubten Aufrufe. p.getMatNr() ohne Cast würde nicht kompilieren.",c:PERSON+STUDENT+R`
void main() {
  Person p = new Student("Ben", 22, 1234);
  Student s = new Student("Cem", 21, 99);
  IO.println(p.getName());
  IO.println(s.getName());
  IO.println(s.getMatNr());
  IO.println(((Student) p).getMatNr());
}`}
};
window.LTDEMO=D;

window.ltDemoBtn=function(id){
  if(!D[id]) return "";
  return '<div class="demo"><button class="btn pr" data-demo="'+id+'">▶ Im Code Schritt für Schritt durchklicken</button><span class="sm mut"> '+esc(D[id].t)+'</span><div class="demobox"></div></div>';
};
function open(btn){
  var id=btn.dataset.demo, d=D[id], box=btn.parentNode.querySelector(".demobox");
  if(btn.dataset.on==="1"){abStop();box.innerHTML="";btn.dataset.on="0";btn.textContent="▶ Im Code Schritt für Schritt durchklicken";return}
  document.querySelectorAll(".demobox").forEach(function(b){b.innerHTML=""});
  document.querySelectorAll("[data-demo]").forEach(function(b){b.dataset.on="0";b.textContent="▶ Im Code Schritt für Schritt durchklicken"});
  var r=MJ.run(MJ.compile(d.c),[],{trace:true,maxSteps:200000});
  box.innerHTML='<p class="sm" style="margin:.6rem 0 .3rem"><b>So geht’s:</b> Mit „Weiter ▶“ springt das Programm eine Zeile weiter (oder mit den Pfeiltasten ← →). Die gelbe Zeile wird gerade ausgeführt. Rechts siehst du, welche Werte die Variablen haben und was ausgegeben wird, oben die Erklärung.</p>'+abPlayerHTML(d.c);
  abPlayer(r.steps||[]);
  btn.dataset.on="1"; btn.textContent="✕ Durchklicken schließen";
  box.scrollIntoView({behavior:"smooth",block:"start"});
}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-demo]");if(b){e.preventDefault();open(b)}});
document.addEventListener("keydown",function(e){if(AB.key&&/^#\/java\/livetest/.test(location.hash)&&document.querySelector(".demobox #abcode"))AB.key(e)});

var st=document.createElement("style");
st.textContent='.demo{margin:.2rem 0 .8rem}.demo>.sm{display:inline}.demobox:not(:empty){margin-top:.4rem;padding:.6rem;border:1px solid var(--line);border-radius:12px;background:var(--card)}.demobox .pgrid{grid-template-columns:1fr}@media(min-width:900px){.demobox .pgrid{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)}}';
document.head.appendChild(st);
})();
