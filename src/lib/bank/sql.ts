import type { PracticeQuestion } from "@/lib/practice-types";

export const SQL_BANK: PracticeQuestion[] = [
  {
    id: "sql-filter-sort",
    topic: "sql",
    level: "warm-up",
    title: "Class list, highest marks first",
    hint: "Keep one class, keep high marks, then sort high to low.",
    prompt:
      "Table Student(RollNo, Name, Class, Marks, City). Display Name and Marks of students in class 12A whose marks are greater than 80, highest marks first.",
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
    id: "sql-distinct-city",
    topic: "sql",
    level: "warm-up",
    title: "Each city once",
    hint: "One row per city. Duplicates must disappear.",
    prompt: "Using Student(RollNo, Name, Class, Marks, City), list each city only once.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "DISTINCT", "City", "FROM", "Student"],
    model: `SELECT DISTINCT City
FROM Student;`,
  },
  {
    id: "sql-or-patient",
    topic: "sql",
    level: "warm-up",
    title: "Ward or a low fee",
    hint: "OR keeps a row when either test is true. Do not use AND.",
    prompt:
      "Table Patient(Pid, Pname, Ward, Fee). Display Pname and Fee of patients who are in ward ICU or whose fee is less than 2000.",
    setup: `Patient
Pid | Pname | Ward    | Fee
1   | Meera | General | 1500
2   | Arun  | ICU     | 8000
3   | Sia   | ICU     | 1200`,
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "Pname", "Fee", "FROM", "Patient", "WHERE", "ICU", "OR", "2000"],
    traps: ["AND Ward"],
    model: `SELECT Pname, Fee
FROM Patient
WHERE Ward = 'ICU' OR Fee < 2000;`,
  },
  {
    id: "sql-between-salary",
    topic: "sql",
    level: "warm-up",
    title: "Salaries in a range",
    hint: "BETWEEN includes both ends. Name the columns the question asks for.",
    prompt:
      "Table Employee(Eid, Ename, Dept, Salary). Display Ename and Salary of employees whose salary is from 40000 to 70000, both ends included.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "Ename", "Salary", "FROM", "Employee", "BETWEEN", "40000", "70000"],
    model: `SELECT Ename, Salary
FROM Employee
WHERE Salary BETWEEN 40000 AND 70000;`,
  },
  {
    id: "sql-like-title",
    topic: "sql",
    level: "warm-up",
    title: "Titles that start with Data",
    hint: "% stands for any rest of the text. The pattern is a string.",
    prompt:
      "Table Book(Bid, Title, Author, Price). Display Title and Author of books whose title starts with Data.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "Title", "Author", "FROM", "Book", "LIKE", "Data%"],
    model: `SELECT Title, Author
FROM Book
WHERE Title LIKE 'Data%';`,
  },
  {
    id: "sql-in-dept",
    topic: "sql",
    level: "warm-up",
    title: "Three departments only",
    hint: "IN is a list of allowed values, not three OR clauses you have to write.",
    prompt:
      "Table Employee(Eid, Ename, Dept, Salary). Display Ename and Dept for employees in Sales, HR, or Accounts.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "Ename", "Dept", "FROM", "Employee", "IN", "Sales", "HR", "Accounts"],
    model: `SELECT Ename, Dept
FROM Employee
WHERE Dept IN ('Sales', 'HR', 'Accounts');`,
  },
  {
    id: "sql-not-delhi",
    topic: "sql",
    level: "board",
    title: "Everyone except two cities",
    hint: "NOT IN removes the listed values. NULL cities will not appear, and that is acceptable here.",
    prompt:
      "Table Student(RollNo, Name, City). Display Name and City of students who are not from Delhi and not from Mumbai.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "Name", "City", "FROM", "Student", "NOT IN", "Delhi", "Mumbai"],
    model: `SELECT Name, City
FROM Student
WHERE City NOT IN ('Delhi', 'Mumbai');`,
  },
  {
    id: "sql-order-two",
    topic: "sql",
    level: "board",
    title: "Class ascending, marks descending",
    hint: "Two sort keys. The second key breaks ties inside a class.",
    prompt:
      "Table Student(RollNo, Name, Class, Marks). Display Name, Class and Marks, sorted by class A to Z, and within the same class by marks high to low.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "Name", "Class", "Marks", "ORDER BY", "ASC", "DESC"],
    model: `SELECT Name, Class, Marks
FROM Student
ORDER BY Class ASC, Marks DESC;`,
  },
  {
    id: "sql-count-class",
    topic: "sql",
    level: "warm-up",
    title: "How many in 12B",
    hint: "COUNT counts rows. The class test belongs in WHERE, not HAVING.",
    prompt: "Table Student(RollNo, Name, Class, Marks). Display how many students are in class 12B.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "COUNT", "FROM", "Student", "WHERE", "12B"],
    traps: ["GROUP BY", "HAVING"],
    model: `SELECT COUNT(*)
FROM Student
WHERE Class = '12B';`,
  },
  {
    id: "sql-min-max",
    topic: "sql",
    level: "warm-up",
    title: "Lowest and highest fee",
    hint: "Two aggregates in one select list. No GROUP BY, because you want one row for the whole table.",
    prompt: "Table Course(Cid, Cname, Fee). Display the lowest fee and the highest fee.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "MIN", "Fee", "MAX", "FROM", "Course"],
    model: `SELECT MIN(Fee), MAX(Fee)
FROM Course;`,
  },
  {
    id: "sql-group-avg",
    topic: "sql",
    level: "board",
    title: "Average marks of each class",
    hint: "One row per class. The aggregate is AVG, and the group key is Class.",
    prompt: "Using Student(RollNo, Name, Class, Marks, City), display each Class and the average marks of that class.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "Class", "AVG", "Marks", "FROM", "Student", "GROUP BY"],
    traps: ["WHERE AVG"],
    model: `SELECT Class, AVG(Marks)
FROM Student
GROUP BY Class;`,
  },
  {
    id: "sql-sum-shop",
    topic: "sql",
    level: "board",
    title: "Total sales of each shop",
    hint: "SUM adds the amount inside each shop. GROUP BY Shop.",
    prompt:
      "Table Sale(BillNo, Shop, Amount). Display each Shop and the total amount sold by that shop.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "Shop", "SUM", "Amount", "FROM", "Sale", "GROUP BY"],
    model: `SELECT Shop, SUM(Amount)
FROM Sale
GROUP BY Shop;`,
  },
  {
    id: "sql-having-city",
    topic: "sql",
    level: "board",
    title: "Cities with more than one student",
    hint: "GROUP BY makes the groups. HAVING filters groups. WHERE cannot use COUNT.",
    prompt:
      "Using Student(RollNo, Name, Class, Marks, City), display City and the number of students there, only for cities with more than one student.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "City", "COUNT", "FROM", "Student", "GROUP BY", "HAVING", "> 1"],
    traps: ["WHERE COUNT"],
    model: `SELECT City, COUNT(*)
FROM Student
GROUP BY City
HAVING COUNT(*) > 1;`,
  },
  {
    id: "sql-having-avg",
    topic: "sql",
    level: "board",
    title: "Departments whose average salary exceeds 60000",
    hint: "Filter the groups with HAVING, after GROUP BY. Do not write WHERE AVG.",
    prompt:
      "Table Employee(Eid, Ename, Dept, Salary). Display Dept and the average salary, only for departments whose average salary is greater than 60000.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "Dept", "AVG", "Salary", "GROUP BY", "HAVING", "60000"],
    traps: ["WHERE AVG"],
    model: `SELECT Dept, AVG(Salary)
FROM Employee
GROUP BY Dept
HAVING AVG(Salary) > 60000;`,
  },
  {
    id: "sql-topper",
    topic: "sql",
    level: "board",
    title: "Name of the topper",
    hint: "A nested query finds the highest marks. The outer query finds who has that marks.",
    prompt:
      "Table Student(RollNo, Name, Marks). Display Name and Marks of the student or students who scored the highest marks.",
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "Name", "Marks", "FROM", "Student", "WHERE", "MAX"],
    model: `SELECT Name, Marks
FROM Student
WHERE Marks = (SELECT MAX(Marks) FROM Student);`,
  },
  {
    id: "sql-join-issue",
    topic: "sql",
    level: "board",
    title: "Book title with the member who issued it",
    hint: "Two tables. Match them on Bid. Do not list every book against every issue.",
    prompt:
      "Book(Bid, Title, Author) and Issue(Iid, Bid, Member). Display Title and Member for every issue, matched on Bid.",
    setup: `Book                         Issue
Bid | Title | Author          Iid | Bid | Member
1   | Dune  | Herbert         10  | 1   | Aman
2   | Emma  | Austen          11  | 2   | Riya`,
    starter: "-- write one SELECT\n",
    checks: ["SELECT", "Title", "Member", "JOIN", "ON", "Bid"],
    traps: ["CROSS JOIN"],
    model: `SELECT Book.Title, Issue.Member
FROM Book
INNER JOIN Issue ON Book.Bid = Issue.Bid;`,
  },
  {
    id: "sql-create",
    topic: "sql",
    level: "board",
    title: "Create the Employee table",
    hint: "This builds the table. Eid is the primary key. Ename cannot be empty.",
    prompt:
      "Create table Employee with Eid as an integer primary key, Ename as VARCHAR(30) that cannot be null, Dept as VARCHAR(20), and Salary as INT.",
    starter: "-- write one CREATE TABLE\n",
    checks: ["CREATE TABLE", "Employee", "Eid", "PRIMARY KEY", "Ename", "VARCHAR", "NOT NULL", "Salary"],
    traps: ["INSERT INTO"],
    model: `CREATE TABLE Employee (
  Eid INT PRIMARY KEY,
  Ename VARCHAR(30) NOT NULL,
  Dept VARCHAR(20),
  Salary INT
);`,
  },
  {
    id: "sql-insert",
    topic: "sql",
    level: "warm-up",
    title: "Insert one book",
    hint: "One new row. Quote the text values. Do not create the table again.",
    prompt:
      "Table Book(Bid, Title, Author, Price) already exists. Insert this row: Bid 12, Title Cosmos, Author Sagan, Price 450.",
    starter: "-- write one INSERT\n",
    checks: ["INSERT INTO", "Book", "VALUES", "12", "Cosmos", "Sagan", "450"],
    traps: ["CREATE TABLE"],
    model: `INSERT INTO Book (Bid, Title, Author, Price)
VALUES (12, 'Cosmos', 'Sagan', 450);`,
  },
  {
    id: "sql-update-grace",
    topic: "sql",
    level: "board",
    title: "Add grace marks",
    hint: "Change existing rows. Leave students who already have 75 or more.",
    prompt: "Using Student(RollNo, Name, Class, Marks, City), increase Marks by 5 where marks are less than 75.",
    starter: "-- write one UPDATE\n",
    checks: ["UPDATE", "Student", "SET", "Marks", "WHERE", "75"],
    traps: ["DELETE", "DROP TABLE"],
    model: `UPDATE Student
SET Marks = Marks + 5
WHERE Marks < 75;`,
  },
  {
    id: "sql-update-two",
    topic: "sql",
    level: "board",
    title: "Move one employee",
    hint: "SET can change two columns. WHERE must name one employee, or you will rewrite the whole table.",
    prompt:
      "Table Employee(Eid, Ename, Dept, City). For Eid 14, set Dept to Sales and City to Pune.",
    starter: "-- write one UPDATE\n",
    checks: ["UPDATE", "Employee", "SET", "Dept", "Sales", "City", "Pune", "WHERE", "14"],
    traps: ["DELETE"],
    model: `UPDATE Employee
SET Dept = 'Sales', City = 'Pune'
WHERE Eid = 14;`,
  },
  {
    id: "sql-delete-null",
    topic: "sql",
    level: "board",
    title: "Remove rows with missing marks",
    hint: "NULL is not equal to 0. Do not remove the table.",
    prompt: "Using Student(RollNo, Name, Class, Marks, City), delete the rows where Marks is missing.",
    starter: "-- write one DELETE\n",
    checks: ["DELETE", "FROM", "Student", "WHERE", "IS NULL"],
    traps: ["DROP TABLE", "= NULL"],
    model: `DELETE FROM Student
WHERE Marks IS NULL;`,
  },
  {
    id: "sql-delete-shop",
    topic: "sql",
    level: "board",
    title: "Delete one shop's bills",
    hint: "DELETE FROM removes rows. Without WHERE, every bill would go.",
    prompt: "Table Sale(BillNo, Shop, Amount). Delete every bill of the shop named OldMart.",
    starter: "-- write one DELETE\n",
    checks: ["DELETE FROM", "Sale", "WHERE", "OldMart"],
    traps: ["DROP TABLE"],
    model: `DELETE FROM Sale
WHERE Shop = 'OldMart';`,
  },
  {
    id: "sql-alter-add",
    topic: "sql",
    level: "warm-up",
    title: "Add a phone column",
    hint: "This changes the table structure, not the data.",
    prompt: "Add a column Phone of type VARCHAR(15) to the Student table.",
    starter: "-- write one ALTER\n",
    checks: ["ALTER TABLE", "Student", "ADD", "Phone", "VARCHAR"],
    traps: ["DROP TABLE", "UPDATE Student"],
    model: `ALTER TABLE Student
ADD Phone VARCHAR(15);`,
  },
  {
    id: "sql-alter-modify",
    topic: "sql",
    level: "board",
    title: "Widen the title column",
    hint: "MODIFY changes the type or size of a column that already exists. It does not add a new one.",
    prompt: "In table Book, change Title so it can hold VARCHAR(80).",
    starter: "-- write one ALTER\n",
    checks: ["ALTER TABLE", "Book", "MODIFY", "Title", "VARCHAR(80)"],
    traps: ["ADD Title"],
    model: `ALTER TABLE Book
MODIFY Title VARCHAR(80);`,
  },
  {
    id: "sql-alter-drop-rename",
    topic: "sql",
    level: "board",
    title: "Drop a column, then rename one",
    hint: "Two statements. DROP COLUMN removes it. RENAME COLUMN keeps the data under a new name.",
    prompt:
      "On table Student, remove the column City. Then rename column Marks to Score.",
    starter: "-- write two ALTER statements\n",
    checks: ["ALTER TABLE", "Student", "DROP COLUMN", "City", "RENAME COLUMN", "Marks", "Score"],
    traps: ["DROP TABLE", "DELETE FROM"],
    model: `ALTER TABLE Student
DROP COLUMN City;

ALTER TABLE Student
RENAME COLUMN Marks TO Score;`,
  },
];
