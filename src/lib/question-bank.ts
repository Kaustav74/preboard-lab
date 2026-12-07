import type { PracticeQuestion, TopicId } from "@/lib/practice-types";

export const BANK: PracticeQuestion[] = [
  {
    id: "sql-filter-sort",
    topic: "sql",
    level: "warm-up",
    title: "Filter a class, then sort",
    hint: "Keep one class, keep high marks, then sort high to low.",
    prompt:
      "Table Student(RollNo, Name, Class, Marks, City). Write a query to display Name and Marks of students in class 12A whose marks are greater than 80, highest marks first.",
    setup: `Student
RollNo | Name  | Class | Marks | City
1      | Aman  | 12A   | 88    | Delhi
2      | Riya  | 12B   | 95    | Mumbai
3      | Kabir | 12A   | 72    | Delhi
5      | Om    | 12A   | 91    | Delhi`,
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "Name", "Marks", "FROM", "Student", "WHERE", "12A", "80", "ORDER BY", "DESC"],
    traps: ["DELETE", "DROP TABLE"],
    model: `SELECT Name, Marks
FROM Student
WHERE Class = '12A' AND Marks > 80
ORDER BY Marks DESC;`,
  },
  {
    id: "sql-distinct",
    topic: "sql",
    level: "warm-up",
    title: "Unique cities",
    hint: "One row per city. Duplicates must disappear.",
    prompt: "Using Student(RollNo, Name, Class, Marks, City), list each city only once.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "DISTINCT", "City", "FROM", "Student"],
    traps: ["GROUP BY City HAVING"],
    model: `SELECT DISTINCT City
FROM Student;`,
  },
  {
    id: "sql-group-avg",
    topic: "sql",
    level: "board",
    title: "Average marks by class",
    hint: "One row per class. Use an aggregate, not a filter on a single student.",
    prompt:
      "Using Student(RollNo, Name, Class, Marks, City), display each Class and the average marks of that class.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "Class", "AVG", "Marks", "FROM", "Student", "GROUP BY"],
    traps: ["WHERE AVG"],
    model: `SELECT Class, AVG(Marks)
FROM Student
GROUP BY Class;`,
  },
  {
    id: "sql-having",
    topic: "sql",
    level: "board",
    title: "Cities with more than one student",
    hint: "GROUP BY makes the groups. HAVING filters groups, not rows.",
    prompt:
      "Using Student(RollNo, Name, Class, Marks, City), display City and the number of students in that city, but only for cities that have more than one student.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "City", "COUNT", "FROM", "Student", "GROUP BY", "HAVING"],
    traps: ["WHERE COUNT"],
    model: `SELECT City, COUNT(*)
FROM Student
GROUP BY City
HAVING COUNT(*) > 1;`,
  },
  {
    id: "sql-update",
    topic: "sql",
    level: "board",
    title: "Grace marks",
    hint: "Change existing rows. Do not insert a new row, and do not touch students who already scored 75 or more.",
    prompt:
      "Using Student(RollNo, Name, Class, Marks, City), increase Marks by 5 for every student whose marks are less than 75.",
    starter: "-- write one UPDATE\n",
    checks: ["UPDATE", "Student", "SET", "Marks", "WHERE", "75"],
    traps: ["DELETE", "DROP TABLE"],
    model: `UPDATE Student
SET Marks = Marks + 5
WHERE Marks < 75;`,
  },
  {
    id: "sql-delete-null",
    topic: "sql",
    level: "board",
    title: "Remove unknown marks",
    hint: "NULL is not equal to 0. Do not remove the table.",
    prompt: "Using Student(RollNo, Name, Class, Marks, City), delete the rows where Marks is missing.",
    starter: "-- write one DELETE\n",
    checks: ["DELETE", "FROM", "Student", "WHERE", "IS NULL"],
    traps: ["DROP TABLE", "= NULL"],
    model: `DELETE FROM Student
WHERE Marks IS NULL;`,
  },
  {
    id: "sql-alter",
    topic: "sql",
    level: "warm-up",
    title: "Add a phone column",
    hint: "This changes the table structure, not the data.",
    prompt: "Add a column Phone of type VARCHAR(15) to the Student table.",
    starter: "-- write one ALTER\n",
    checks: ["ALTER TABLE", "Student", "ADD", "Phone", "VARCHAR"],
    traps: ["DROP TABLE", "UPDATE"],
    model: `ALTER TABLE Student
ADD Phone VARCHAR(15);`,
  },
  {
    id: "stk-menu",
    topic: "stack",
    level: "board",
    title: "Menu-driven stack",
    hint: "The top of the list is the top of the stack. Popping an empty stack must not crash.",
    prompt:
      "Implement a stack using a Python list. Write push(item), pop(), peek() and display(). pop and peek must print Underflow when the stack is empty. display prints from top to bottom, or Stack is empty.",
    starter: `stack = []

def push(item):
    pass

def pop():
    pass

def peek():
    pass

def display():
    pass
`,
    checks: ["def push", "append", "def pop", "def peek", "Underflow", "def display"],
    traps: ["stack.insert(0"],
    model: `stack = []

def push(item):
    stack.append(item)

def pop():
    if len(stack) == 0:
        print("Underflow")
        return None
    return stack.pop()

def peek():
    if len(stack) == 0:
        print("Underflow")
        return None
    return stack[-1]

def display():
    if len(stack) == 0:
        print("Stack is empty")
    else:
        for item in reversed(stack):
            print(item)
`,
  },
  {
    id: "stk-fives",
    topic: "stack",
    level: "board",
    title: "Push multiples of 5, then pop",
    hint: "Walk the list once. Only some numbers go on the stack. Then empty the stack.",
    prompt:
      "N = [12, 15, 30, 7, 45, 9]. Write PUSH_FIVE(N) to push numbers divisible by 5, then POP_ALL() to pop and print every item until the stack is empty.",
    starter: `N = [12, 15, 30, 7, 45, 9]
stack = []

def PUSH_FIVE(nums):
    pass

def POP_ALL():
    pass
`,
    checks: ["def PUSH_FIVE", "% 5", "append", "def POP_ALL", "pop"],
    model: `N = [12, 15, 30, 7, 45, 9]
stack = []

def PUSH_FIVE(nums):
    for n in nums:
        if n % 5 == 0:
            stack.append(n)

def POP_ALL():
    while stack:
        print(stack.pop(), end=" ")
    print()

PUSH_FIVE(N)
POP_ALL()
`,
  },
  {
    id: "stk-dict",
    topic: "stack",
    level: "board",
    title: "Players above 75",
    hint: "The dictionary values are marks. Only the names go on the stack.",
    prompt:
      "R = {'Om': 76, 'Jai': 45, 'Bob': 89, 'Ali': 65, 'Anu': 90}. Write PUSH(R) to push the names whose marks are greater than 75, then pop and print every name until the stack is empty.",
    starter: `R = {"Om": 76, "Jai": 45, "Bob": 89, "Ali": 65, "Anu": 90}
stack = []

def PUSH(record):
    pass
`,
    checks: ["append", "75", "pop", "while"],
    model: `R = {"Om": 76, "Jai": 45, "Bob": 89, "Ali": 65, "Anu": 90}
stack = []

def PUSH(record):
    for name in record:
        if record[name] > 75:
            stack.append(name)

PUSH(R)
while stack:
    print(stack.pop())
`,
  },
  {
    id: "stk-reverse",
    topic: "stack",
    level: "warm-up",
    title: "Reverse a string with a stack",
    hint: "Push every character, then pop them into a new string.",
    prompt:
      'Write reverse_string(text) that uses a stack (a list) to return the reversed string. reverse_string("Hello") should return "olleH".',
    starter: `def reverse_string(text):
    stack = []
    # push, then pop
    return ""
`,
    checks: ["def reverse_string", "append", "pop", "return"],
    traps: ["text[::-1]", "reversed(text)"],
    model: `def reverse_string(text):
    stack = []
    for ch in text:
        stack.append(ch)
    out = ""
    while stack:
        out += stack.pop()
    return out
`,
  },
  {
    id: "stk-underflow-only",
    topic: "stack",
    level: "warm-up",
    title: "Safe pop",
    hint: "Check the length before you call pop.",
    prompt:
      "A stack is stored in the list named stack. Write a function pop_item() that returns the top item, or the string Underflow if the stack is empty.",
    starter: `stack = []

def pop_item():
    pass
`,
    checks: ["def pop_item", "len", "Underflow", "pop"],
    model: `def pop_item():
    if len(stack) == 0:
        return "Underflow"
    return stack.pop()
`,
  },
  {
    id: "file-count",
    topic: "files",
    level: "board",
    title: "Count letters in a text file",
    hint: "Read the whole file, then walk each character. Vowels, consonants, upper, lower are four counts.",
    prompt:
      'story.txt already exists. Write count_letters() that prints how many vowels, consonants, uppercase letters and lowercase letters are in the file.',
    starter: `def count_letters():
    pass
`,
    checks: ["open", "story.txt", "vowel", "consonant", "isupper", "islower"],
    model: `def count_letters():
    vowels = "aeiouAEIOU"
    v = c = u = l = 0
    with open("story.txt", "r") as f:
        data = f.read()
    for ch in data:
        if ch in vowels:
            v += 1
        if ch.isalpha() and ch not in vowels:
            c += 1
        if ch.isupper():
            u += 1
        if ch.islower():
            l += 1
    print("Vowels:", v)
    print("Consonants:", c)
    print("Uppercase:", u)
    print("Lowercase:", l)
`,
  },
  {
    id: "file-hash",
    topic: "files",
    level: "board",
    title: "Words separated by #",
    hint: "One line at a time. Split on spaces, join with a hash.",
    prompt:
      "Read story.txt line by line. For each line, display the words separated by #. A line \"the sky is blue\" becomes the#sky#is#blue.",
    starter: `def show_words():
    pass
`,
    checks: ["open", "story.txt", "split", "#"],
    model: `def show_words():
    with open("story.txt", "r") as f:
        for line in f:
            words = line.split()
            print("#".join(words))
`,
  },
  {
    id: "file-drop-a",
    topic: "files",
    level: "board",
    title: "Drop lines that contain a",
    hint: "Read one file, write the kept lines to a different file.",
    prompt:
      "Read story.txt. Write every line that does not contain the letter a (upper or lower) into clean.txt. Lines that contain a are left out.",
    starter: `def copy_clean():
    pass
`,
    checks: ["open", "story.txt", "clean.txt", "write", "for"],
    model: `def copy_clean():
    with open("story.txt", "r") as src, open("clean.txt", "w") as out:
        for line in src:
            if "a" not in line.lower():
                out.write(line)
`,
  },
  {
    id: "file-bin-search",
    topic: "files",
    level: "board",
    title: "Search a binary file",
    hint: "Records were dumped one by one with pickle. Stop at the end of the file without crashing.",
    prompt:
      "student.dat stores records as lists [roll, name, marks], written with pickle.dump. Write search(roll) to print the matching record, or Record not found.",
    starter: `import pickle

def search(roll):
    pass
`,
    checks: ["pickle.load", "rb", "EOFError", "Record not found"],
    model: `import pickle

def search(roll):
    found = False
    with open("student.dat", "rb") as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec[0] == roll:
                    print(rec)
                    found = True
                    break
        except EOFError:
            pass
    if not found:
        print("Record not found")
`,
  },
  {
    id: "file-bin-update",
    topic: "files",
    level: "board",
    title: "Update marks in a binary file",
    hint: "Do not overwrite a single record in the middle of the file. Read everything, change the list, write the file again.",
    prompt:
      "student.dat stores [roll, name, marks] with pickle. Write update_marks(roll, new_marks) that changes the marks of that roll and saves the file.",
    starter: `import pickle

def update_marks(roll, new_marks):
    pass
`,
    checks: ["pickle.load", "pickle.dump", "rb", "wb", "EOFError"],
    traps: ["seek(0)"],
    model: `import pickle

def update_marks(roll, new_marks):
    records = []
    with open("student.dat", "rb") as f:
        try:
            while True:
                records.append(pickle.load(f))
        except EOFError:
            pass
    for rec in records:
        if rec[0] == roll:
            rec[2] = new_marks
    with open("student.dat", "wb") as f:
        for rec in records:
            pickle.dump(rec, f)
`,
  },
  {
    id: "file-csv",
    topic: "files",
    level: "warm-up",
    title: "Search a password in CSV",
    hint: "Each row is user id, then password. Use the csv module, not split if you can.",
    prompt:
      "users.csv has rows [user id, password]. Write search_password(uid) that prints the password for that user id, or User not found.",
    starter: `import csv

def search_password(uid):
    pass
`,
    checks: ["csv.reader", "open", "users.csv", "User not found"],
    model: `import csv

def search_password(uid):
    with open("users.csv", "r") as f:
        for row in csv.reader(f):
            if row and row[0] == uid:
                print("Password:", row[1])
                return
    print("User not found")
`,
  },
  {
    id: "py-select",
    topic: "pycon",
    level: "board",
    title: "Students whose fees are under 5000",
    hint: "Connect, cursor, execute a SELECT, fetch the rows, print them. No commit is required for a read.",
    prompt:
      "Database SCHOOL, table Account(Stud_id, Sname, Class, Fees). Username admin, password root, host localhost. Write a program that prints every row where Fees is less than 5000.",
    starter: `import mysql.connector

# connect and print the rows
`,
    checks: ["mysql.connector.connect", "cursor", "execute", "SELECT", "Fees", "5000", "fetchall"],
    traps: ["f\"SELECT", "Fees < \" +"],
    model: `import mysql.connector

con = mysql.connector.connect(
    host="localhost",
    user="admin",
    password="root",
    database="SCHOOL",
)
cur = con.cursor()
cur.execute("SELECT * FROM Account WHERE Fees < 5000")
for row in cur.fetchall():
    print(row)
con.close()
`,
  },
  {
    id: "py-insert",
    topic: "pycon",
    level: "board",
    title: "Insert a student safely",
    hint: "Use %s placeholders. The new row is not saved until you commit.",
    prompt:
      "Connection is already open as con, cursor as cur, database school, table student(rollno, name, class, marks). Write the statements that insert one student from variables rno, name, cls, marks and save the change.",
    starter: `# con and cur already exist
rno = 12
name = "Aman"
cls = "12A"
marks = 88
`,
    checks: ["INSERT", "student", "%s", "execute", "commit"],
    traps: ["f\"INSERT", "+ name +"],
    model: `cur.execute(
    "INSERT INTO student VALUES (%s, %s, %s, %s)",
    (rno, name, cls, marks),
)
con.commit()
`,
  },
  {
    id: "py-update",
    topic: "pycon",
    level: "board",
    title: "Update marks and report the count",
    hint: "WHERE must limit the row. Print how many rows changed.",
    prompt:
      "con and cur are already connected to database school, table student(rollno, name, marks). Set marks to new_marks for roll number rno, save it, and print how many rows were updated.",
    starter: `# con and cur already exist
rno = 12
new_marks = 95
`,
    checks: ["UPDATE", "SET", "WHERE", "%s", "execute", "commit", "rowcount"],
    model: `cur.execute(
    "UPDATE student SET marks = %s WHERE rollno = %s",
    (new_marks, rno),
)
con.commit()
print(cur.rowcount, "record(s) updated")
`,
  },
  {
    id: "py-delete",
    topic: "pycon",
    level: "board",
    title: "Delete one roll number",
    hint: "A DELETE without WHERE removes every row. Save the change.",
    prompt:
      "con and cur are connected to table student. Delete the student whose roll number is rno and save the change. Print how many rows were deleted.",
    starter: `# con and cur already exist
rno = 12
`,
    checks: ["DELETE", "WHERE", "%s", "execute", "commit", "rowcount"],
    traps: ["DROP TABLE"],
    model: `cur.execute("DELETE FROM student WHERE rollno = %s", (rno,))
con.commit()
print(cur.rowcount, "record(s) deleted")
`,
  },
  {
    id: "py-alter",
    topic: "pycon",
    level: "warm-up",
    title: "ALTER from Python",
    hint: "The SQL still runs through the cursor. Adding a column is DDL.",
    prompt:
      "con and cur are connected to database school. From Python, add a column Email VARCHAR(40) to table student.",
    starter: `# con and cur already exist
`,
    checks: ["ALTER TABLE", "student", "ADD", "Email", "VARCHAR", "execute"],
    model: `cur.execute("ALTER TABLE student ADD Email VARCHAR(40)")
con.commit()
`,
  },
];

export function questionsFor(topic: TopicId): PracticeQuestion[] {
  return BANK.filter((question) => question.topic === topic);
}

export function firstQuestion(topic: TopicId): PracticeQuestion {
  return questionsFor(topic)[0] ?? BANK[0];
}
