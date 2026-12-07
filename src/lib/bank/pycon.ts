import type { PracticeQuestion } from "@/lib/practice-types";

export const PYCON_BANK: PracticeQuestion[] = [
  {
    id: "py-connect-select",
    topic: "pycon",
    level: "board",
    title: "Connect and print cheap accounts",
    hint: "A full program: import, connect, cursor, SELECT, fetchall, close. A read does not need commit.",
    prompt:
      "Database SCHOOL, table Account(Stud_id, Sname, Class, Fees). Username admin, password root, host localhost. Write a program that prints every row where Fees is less than 5000.",
    starter: `import mysql.connector

# connect and print the rows
`,
    checks: ["mysql.connector.connect", "cursor", "execute", "SELECT", "Fees", "5000", "fetchall", "close"],
    traps: ['f"SELECT', "Fees < \" +"],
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
cur.close()
con.close()
`,
  },
  {
    id: "py-try-connect",
    topic: "pycon",
    level: "board",
    title: "Report a failed connection",
    hint: "Put connect inside try. On mysql.connector.Error, print Connection failed. Do not let the program crash.",
    prompt:
      "Host localhost, user admin, password root, database SCHOOL. Write a program that prints Connected when the connection works, and Connection failed when it does not. Close the connection only if it opened.",
    starter: `import mysql.connector
`,
    checks: ["try", "mysql.connector.connect", "except", "Error", "Connected", "Connection failed", "close"],
    model: `import mysql.connector

try:
    con = mysql.connector.connect(
        host="localhost",
        user="admin",
        password="root",
        database="SCHOOL",
    )
    print("Connected")
    con.close()
except mysql.connector.Error:
    print("Connection failed")
`,
  },
  {
    id: "py-create-table",
    topic: "pycon",
    level: "board",
    title: "Create Book from Python",
    hint: "The SQL runs through cursor.execute. Bid is the primary key. Commit, then close both.",
    prompt:
      "Already connected to database LIBRARY as con, cursor cur. Create table Book with Bid INT primary key, Title VARCHAR(40) NOT NULL, and Price INT. Save it and close the cursor and the connection.",
    starter: `# con and cur already exist
`,
    checks: ["CREATE TABLE", "Book", "PRIMARY KEY", "NOT NULL", "execute", "commit", "close"],
    model: `cur.execute("""
CREATE TABLE Book (
  Bid INT PRIMARY KEY,
  Title VARCHAR(40) NOT NULL,
  Price INT
)
""")
con.commit()
cur.close()
con.close()
`,
  },
  {
    id: "py-insert",
    topic: "pycon",
    level: "board",
    title: "Insert one student with placeholders",
    hint: "Use %s placeholders. The row is not saved until commit.",
    prompt:
      "con and cur are open on database school, table student(rollno, name, class, marks). Insert the student stored in rno, name, cls and marks, and save the change.",
    starter: `# con and cur already exist
rno = 12
name = "Aman"
cls = "12A"
marks = 88
`,
    checks: ["INSERT", "student", "%s", "execute", "commit"],
    traps: ['f"INSERT', "+ name +"],
    model: `cur.execute(
    "INSERT INTO student (rollno, name, class, marks) VALUES (%s, %s, %s, %s)",
    (rno, name, cls, marks),
)
con.commit()
`,
  },
  {
    id: "py-many",
    topic: "pycon",
    level: "board",
    title: "Insert three employees at once",
    hint: "executemany takes the SQL once and a list of tuples. Still commit.",
    prompt:
      "con and cur are open. Table Employee(Eid, Ename, Salary) exists. Insert these three rows with executemany and save: (1, 'Aman', 50000), (2, 'Riya', 62000), (3, 'Om', 48000).",
    starter: `# con and cur already exist
rows = [(1, "Aman", 50000), (2, "Riya", 62000), (3, "Om", 48000)]
`,
    checks: ["executemany", "INSERT", "Employee", "%s", "commit"],
    traps: ['f"INSERT'],
    model: `rows = [(1, "Aman", 50000), (2, "Riya", 62000), (3, "Om", 48000)]
cur.executemany(
    "INSERT INTO Employee (Eid, Ename, Salary) VALUES (%s, %s, %s)",
    rows,
)
con.commit()
`,
  },
  {
    id: "py-insert-show",
    topic: "pycon",
    level: "board",
    title: "Insert a book, then read it back",
    hint: "Commit the insert before you trust a later SELECT. fetchone returns one tuple or None.",
    prompt:
      "con and cur are open on Book(Bid, Title, Price). Insert Bid, Title and Price from the variables bid, title and price. Then print the row you just stored.",
    starter: `# con and cur already exist
bid = 7
title = "Dune"
price = 799
`,
    checks: ["INSERT", "%s", "commit", "SELECT", "fetchone", "print"],
    model: `cur.execute(
    "INSERT INTO Book (Bid, Title, Price) VALUES (%s, %s, %s)",
    (bid, title, price),
)
con.commit()
cur.execute("SELECT * FROM Book WHERE Bid = %s", (bid,))
print(cur.fetchone())
`,
  },
  {
    id: "py-fetchone",
    topic: "pycon",
    level: "board",
    title: "Look up one product",
    hint: "fetchone, not fetchall. If it returns None, the id is missing.",
    prompt:
      "con and cur are open on Product(Pid, Pname, Price). Write the statements that print Pname and Price for the product id stored in pid, or print Not found.",
    starter: `# con and cur already exist
pid = 14
`,
    checks: ["SELECT", "%s", "fetchone", "Not found", "print"],
    model: `cur.execute("SELECT Pname, Price FROM Product WHERE Pid = %s", (pid,))
row = cur.fetchone()
if row:
    print(row[0], row[1])
else:
    print("Not found")
`,
  },
  {
    id: "py-format",
    topic: "pycon",
    level: "warm-up",
    title: "Print names and salaries in two columns",
    hint: "Unpack each tuple from fetchall. Do not print the raw tuple only.",
    prompt:
      "con and cur are open on Employee(Eid, Ename, Salary). Print each name and salary on its own line, name first.",
    starter: `# con and cur already exist
`,
    checks: ["SELECT", "Ename", "Salary", "fetchall", "print"],
    model: `cur.execute("SELECT Ename, Salary FROM Employee")
for name, salary in cur.fetchall():
    print(name, salary)
`,
  },
  {
    id: "py-between",
    topic: "pycon",
    level: "board",
    title: "Marks between two values",
    hint: "Pass both ends as a tuple of placeholders. BETWEEN includes both ends.",
    prompt:
      "con and cur are open on Student(RollNo, Name, Marks). Print Name and Marks where Marks is between the variables low and high, both included.",
    starter: `# con and cur already exist
low = 60
high = 90
`,
    checks: ["SELECT", "BETWEEN", "%s", "fetchall", "print"],
    model: `cur.execute(
    "SELECT Name, Marks FROM Student WHERE Marks BETWEEN %s AND %s",
    (low, high),
)
for name, marks in cur.fetchall():
    print(name, marks)
`,
  },
  {
    id: "py-like",
    topic: "pycon",
    level: "board",
    title: "Names that match a pattern",
    hint: "The pattern, including %, is a Python string passed with %s. Do not glue it into the query.",
    prompt:
      "con and cur are open on Student(RollNo, Name, Marks). pattern holds a LIKE pattern such as 'A%'. Print the names that match it.",
    starter: `# con and cur already exist
pattern = "A%"
`,
    checks: ["SELECT", "LIKE", "%s", "pattern", "fetchall"],
    traps: ['f"SELECT'],
    model: `cur.execute("SELECT Name FROM Student WHERE Name LIKE %s", (pattern,))
for (name,) in cur.fetchall():
    print(name)
`,
  },
  {
    id: "py-order",
    topic: "pycon",
    level: "warm-up",
    title: "Books from dearest to cheapest",
    hint: "ORDER BY belongs inside the SQL string. Then fetch and print.",
    prompt:
      "con and cur are open on Book(Bid, Title, Price). Print Title and Price, highest price first.",
    starter: `# con and cur already exist
`,
    checks: ["SELECT", "Title", "Price", "ORDER BY", "DESC", "fetchall"],
    model: `cur.execute("SELECT Title, Price FROM Book ORDER BY Price DESC")
for row in cur.fetchall():
    print(row)
`,
  },
  {
    id: "py-count",
    topic: "pycon",
    level: "board",
    title: "How many students in a class",
    hint: "COUNT returns one row. fetchone()[0] is the number. Pass the class with %s.",
    prompt:
      "con and cur are open on Student(RollNo, Name, Class, Marks). Print how many students are in the class stored in cls.",
    starter: `# con and cur already exist
cls = "12A"
`,
    checks: ["COUNT", "%s", "fetchone", "print"],
    model: `cur.execute("SELECT COUNT(*) FROM Student WHERE Class = %s", (cls,))
print(cur.fetchone()[0])
`,
  },
  {
    id: "py-group",
    topic: "pycon",
    level: "board",
    title: "Average salary of each department",
    hint: "The GROUP BY is SQL. Python only runs it and prints each pair.",
    prompt:
      "con and cur are open on Employee(Eid, Ename, Dept, Salary). Print each department and its average salary.",
    starter: `# con and cur already exist
`,
    checks: ["SELECT", "AVG", "Salary", "GROUP BY", "Dept", "fetchall", "print"],
    model: `cur.execute("SELECT Dept, AVG(Salary) FROM Employee GROUP BY Dept")
for dept, avg in cur.fetchall():
    print(dept, avg)
`,
  },
  {
    id: "py-update",
    topic: "pycon",
    level: "board",
    title: "Update one student's marks",
    hint: "WHERE must limit the row. Print how many rows changed. Commit.",
    prompt:
      "con and cur are open on student(rollno, name, marks). Set marks to new_marks for roll number rno, save it, and print how many rows were updated.",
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
    id: "py-raise",
    topic: "pycon",
    level: "board",
    title: "Raise a whole department by 10 percent",
    hint: "Salary = Salary * 1.10 changes every matching row in one UPDATE. The department comes from a placeholder.",
    prompt:
      "con and cur are open on Employee(Eid, Ename, Dept, Salary). Increase Salary by 10 percent for the department stored in dept. Save and print how many rows changed.",
    starter: `# con and cur already exist
dept = "Sales"
`,
    checks: ["UPDATE", "Salary", "1.10", "WHERE", "%s", "commit", "rowcount"],
    model: `cur.execute(
    "UPDATE Employee SET Salary = Salary * 1.10 WHERE Dept = %s",
    (dept,),
)
con.commit()
print(cur.rowcount, "record(s) updated")
`,
  },
  {
    id: "py-update-two",
    topic: "pycon",
    level: "board",
    title: "Change city and phone together",
    hint: "One SET clause, two assignments. Three placeholders, in the same order as the tuple.",
    prompt:
      "con and cur are open on Student(RollNo, Name, City, Phone). For roll number rno, set City to city and Phone to phone. Save the change.",
    starter: `# con and cur already exist
rno = 12
city = "Pune"
phone = "9988776655"
`,
    checks: ["UPDATE", "SET", "City", "Phone", "WHERE", "%s", "commit"],
    model: `cur.execute(
    "UPDATE Student SET City = %s, Phone = %s WHERE RollNo = %s",
    (city, phone, rno),
)
con.commit()
`,
  },
  {
    id: "py-delete",
    topic: "pycon",
    level: "board",
    title: "Delete one roll number",
    hint: "A DELETE without WHERE removes every row. Save, then print the count.",
    prompt:
      "con and cur are open on student. Delete the student whose roll number is rno and save the change. Print how many rows were deleted.",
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
    id: "py-delete-class",
    topic: "pycon",
    level: "board",
    title: "Delete a whole class",
    hint: "The class is a value, not a table name. Still use WHERE and commit.",
    prompt:
      "con and cur are open on Student(RollNo, Name, Class, Marks). Delete every student of the class stored in cls. Save and print the number of rows deleted.",
    starter: `# con and cur already exist
cls = "12C"
`,
    checks: ["DELETE FROM", "Student", "WHERE", "Class", "%s", "commit", "rowcount"],
    traps: ["DROP TABLE"],
    model: `cur.execute("DELETE FROM Student WHERE Class = %s", (cls,))
con.commit()
print(cur.rowcount, "record(s) deleted")
`,
  },
  {
    id: "py-delete-zero",
    topic: "pycon",
    level: "board",
    title: "Delete accounts whose fee is zero",
    hint: "Zero is a real value, so = 0 is correct. This is not an IS NULL test.",
    prompt:
      "con and cur are open on Account(Stud_id, Sname, Fees). Delete rows where Fees is 0. Save and print how many rows were deleted.",
    starter: `# con and cur already exist
`,
    checks: ["DELETE FROM", "Account", "Fees", "0", "commit", "rowcount"],
    traps: ["IS NULL", "DROP TABLE"],
    model: `cur.execute("DELETE FROM Account WHERE Fees = 0")
con.commit()
print(cur.rowcount, "record(s) deleted")
`,
  },
  {
    id: "py-delete-city",
    topic: "pycon",
    level: "board",
    title: "Delete employees of one city",
    hint: "Pass the city with a placeholder. Print the row count after commit.",
    prompt:
      "con and cur are open on Employee(Eid, Ename, City). Delete employees whose city is the value in city. Save and print the count.",
    starter: `# con and cur already exist
city = "Delhi"
`,
    checks: ["DELETE FROM", "Employee", "City", "%s", "commit", "rowcount"],
    model: `cur.execute("DELETE FROM Employee WHERE City = %s", (city,))
con.commit()
print(cur.rowcount, "record(s) deleted")
`,
  },
  {
    id: "py-alter-add",
    topic: "pycon",
    level: "warm-up",
    title: "Add Email from Python",
    hint: "ALTER still goes through execute. Adding a column is a structure change.",
    prompt:
      "con and cur are open on database school. Add a column Email VARCHAR(40) to table student, and commit.",
    starter: `# con and cur already exist
`,
    checks: ["ALTER TABLE", "student", "ADD", "Email", "VARCHAR", "execute", "commit"],
    model: `cur.execute("ALTER TABLE student ADD Email VARCHAR(40)")
con.commit()
`,
  },
  {
    id: "py-alter-modify",
    topic: "pycon",
    level: "board",
    title: "Widen Title from Python",
    hint: "MODIFY changes a column that is already there. It is not ADD.",
    prompt:
      "con and cur are open. Change Book.Title so it can store VARCHAR(80). Commit.",
    starter: `# con and cur already exist
`,
    checks: ["ALTER TABLE", "Book", "MODIFY", "Title", "VARCHAR(80)", "commit"],
    traps: ["ADD Title"],
    model: `cur.execute("ALTER TABLE Book MODIFY Title VARCHAR(80)")
con.commit()
`,
  },
  {
    id: "py-alter-drop",
    topic: "pycon",
    level: "board",
    title: "Drop the City column from Python",
    hint: "DROP COLUMN removes one column. DROP TABLE would remove the whole table.",
    prompt: "con and cur are open. Remove the column City from table Student and commit.",
    starter: `# con and cur already exist
`,
    checks: ["ALTER TABLE", "Student", "DROP COLUMN", "City", "commit"],
    traps: ["DROP TABLE"],
    model: `cur.execute("ALTER TABLE Student DROP COLUMN City")
con.commit()
`,
  },
  {
    id: "py-drop-table",
    topic: "pycon",
    level: "board",
    title: "Drop a temporary table",
    hint: "DROP TABLE removes the table itself. Say which table. Commit afterwards.",
    prompt: "con and cur are open. Remove the table TempMarks completely and commit.",
    starter: `# con and cur already exist
`,
    checks: ["DROP TABLE", "TempMarks", "execute", "commit"],
    traps: ["DELETE FROM TempMarks"],
    model: `cur.execute("DROP TABLE TempMarks")
con.commit()
`,
  },
  {
    id: "py-full-search",
    topic: "pycon",
    level: "board",
    title: "Full program: search a member and close",
    hint: "Write the connection yourself. Host localhost, user root, password library, database LIBRARY. Always close what you opened.",
    prompt:
      "Table Member(Mid, Mname, City). Ask is already stored in the variable city. Write a complete program that prints Mid and Mname of members from that city. If none, print No member. Close the cursor and the connection.",
    starter: `import mysql.connector

city = "Pune"
`,
    checks: ["mysql.connector.connect", "LIBRARY", "cursor", "SELECT", "%s", "fetchall", "No member", "close"],
    model: `import mysql.connector

city = "Pune"
con = mysql.connector.connect(
    host="localhost",
    user="root",
    password="library",
    database="LIBRARY",
)
cur = con.cursor()
cur.execute("SELECT Mid, Mname FROM Member WHERE City = %s", (city,))
rows = cur.fetchall()
if rows:
    for mid, name in rows:
        print(mid, name)
else:
    print("No member")
cur.close()
con.close()
`,
  },
];
