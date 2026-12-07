import type { PracticeQuestion } from "@/lib/practice-types";

export const FILE_BANK: PracticeQuestion[] = [
  {
    id: "file-count-letters",
    topic: "files",
    level: "board",
    title: "Vowels, consonants, case",
    hint: "Read the whole file, then walk each character. Four separate counts.",
    prompt:
      "story.txt already exists. Write count_letters() that prints how many vowels, consonants, uppercase letters and lowercase letters are in the file.",
    starter: `def count_letters():
    pass
`,
    checks: ["open", "story.txt", "aeiou", "isupper", "islower", "print"],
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
    id: "file-poem-counts",
    topic: "files",
    level: "warm-up",
    title: "Lines, words and characters",
    hint: "read() once. splitlines() counts lines. split() counts words.",
    prompt:
      "poem.txt exists. Write stats() that prints the number of lines, the number of words, and the number of characters.",
    starter: `def stats():
    pass
`,
    checks: ["open", "poem.txt", "read", "splitlines", "split", "print"],
    model: `def stats():
    with open("poem.txt", "r") as f:
        data = f.read()
    print("Lines:", len(data.splitlines()))
    print("Words:", len(data.split()))
    print("Characters:", len(data))
`,
  },
  {
    id: "file-count-word",
    topic: "files",
    level: "board",
    title: "Count one word, ignoring case",
    hint: "Compare lowercase with lowercase. Punctuation stuck to a word will not match, and that is fine.",
    prompt:
      "Write count_word(word) to count how many times that word appears in story.txt, ignoring case. Print the count.",
    starter: `def count_word(word):
    pass
`,
    checks: ["open", "story.txt", "split", "lower", "print"],
    model: `def count_word(word):
    n = 0
    with open("story.txt", "r") as f:
        for line in f:
            for w in line.split():
                if w.lower() == word.lower():
                    n += 1
    print(n)
`,
  },
  {
    id: "file-hash",
    topic: "files",
    level: "board",
    title: "Join the words of each line with #",
    hint: "One line at a time. Split on spaces, join with a hash.",
    prompt:
      'Read story.txt line by line. For each line, display the words separated by #. "the sky is blue" becomes the#sky#is#blue.',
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
    title: "Copy lines that have no letter a",
    hint: "Read one file, write the kept lines to a different file.",
    prompt:
      "Read story.txt. Write every line that does not contain the letter a (upper or lower) into clean.txt.",
    starter: `def copy_clean():
    pass
`,
    checks: ["open", "story.txt", "clean.txt", "write", "lower"],
    model: `def copy_clean():
    with open("story.txt", "r") as src, open("clean.txt", "w") as out:
        for line in src:
            if "a" not in line.lower():
                out.write(line)
`,
  },
  {
    id: "file-the",
    topic: "files",
    level: "warm-up",
    title: "Lines that start with The",
    hint: "startswith tests the beginning of the line, not a word in the middle.",
    prompt: "Display every line of story.txt that starts with The. Keep the rest of the line as it is.",
    starter: `def show_the():
    pass
`,
    checks: ["open", "story.txt", "startswith", "The"],
    model: `def show_the():
    with open("story.txt", "r") as f:
        for line in f:
            if line.startswith("The"):
                print(line, end="")
`,
  },
  {
    id: "file-numbers",
    topic: "files",
    level: "warm-up",
    title: "Number the lines",
    hint: "enumerate can start at 1. Print the number, then the line.",
    prompt: "Write numbered() to print story.txt with a line number in front of every line, starting at 1.",
    starter: `def numbered():
    pass
`,
    checks: ["open", "story.txt", "enumerate", "print"],
    model: `def numbered():
    with open("story.txt", "r") as f:
        for i, line in enumerate(f, start=1):
            print(i, line, end="")
`,
  },
  {
    id: "file-vowels-line",
    topic: "files",
    level: "board",
    title: "Vowel count of each line",
    hint: "One number per line. Count a, e, i, o, u in either case.",
    prompt: "Write vowel_lines() to print, for each line of story.txt, how many vowels that line contains.",
    starter: `def vowel_lines():
    pass
`,
    checks: ["open", "story.txt", "aeiou", "print"],
    model: `def vowel_lines():
    vowels = "aeiouAEIOU"
    with open("story.txt", "r") as f:
        for line in f:
            n = 0
            for ch in line:
                if ch in vowels:
                    n += 1
            print(n)
`,
  },
  {
    id: "file-longest",
    topic: "files",
    level: "board",
    title: "Longest word in the file",
    hint: "Remember the word with the greatest length. Replace it when you see a longer one.",
    prompt: "Write longest() to print the longest word in story.txt. If several tie, print the first one you met.",
    starter: `def longest():
    pass
`,
    checks: ["open", "story.txt", "split", "len", "print"],
    model: `def longest():
    best = ""
    with open("story.txt", "r") as f:
        for word in f.read().split():
            if len(word) > len(best):
                best = word
    print(best)
`,
  },
  {
    id: "file-copy",
    topic: "files",
    level: "warm-up",
    title: "Copy notes into a backup",
    hint: "Read the source, write the same text to a new file. Do not append.",
    prompt: "Write copy_notes() to copy the entire contents of notes.txt into backup.txt.",
    starter: `def copy_notes():
    pass
`,
    checks: ["open", "notes.txt", "backup.txt", "read", "write"],
    model: `def copy_notes():
    with open("notes.txt", "r") as src, open("backup.txt", "w") as out:
        out.write(src.read())
`,
  },
  {
    id: "file-append",
    topic: "files",
    level: "warm-up",
    title: "Append one line to a log",
    hint: "Mode a adds to the end. Mode w would wipe the log.",
    prompt: "Write append_log(text) to add text as a new line at the end of log.txt. Do not erase old lines.",
    starter: `def append_log(text):
    pass
`,
    checks: ["open", "log.txt", '"a"', "write"],
    traps: ['"w"'],
    model: `def append_log(text):
    with open("log.txt", "a") as f:
        f.write(text + "\\n")
`,
  },
  {
    id: "file-replace",
    topic: "files",
    level: "board",
    title: "Replace a word in place",
    hint: "Read the whole file, change the text, then write it back. Writing while reading the same file will damage it.",
    prompt:
      "Write replace_word(old, new) so every occurrence of old in story.txt is replaced by new. The file itself must be updated.",
    starter: `def replace_word(old, new):
    pass
`,
    checks: ["open", "story.txt", "read", "replace", "write"],
    model: `def replace_word(old, new):
    with open("story.txt", "r") as f:
        data = f.read()
    data = data.replace(old, new)
    with open("story.txt", "w") as f:
        f.write(data)
`,
  },
  {
    id: "file-sum",
    topic: "files",
    level: "board",
    title: "Sum the integers in a text file",
    hint: "One integer on each line. Skip blank lines. int() turns the text into a number.",
    prompt: "numbers.txt has one integer on each line. Write total() to print the sum of those integers.",
    starter: `def total():
    pass
`,
    checks: ["open", "numbers.txt", "strip", "int", "print"],
    model: `def total():
    s = 0
    with open("numbers.txt", "r") as f:
        for line in f:
            line = line.strip()
            if line:
                s += int(line)
    print(s)
`,
  },
  {
    id: "file-write-lines",
    topic: "files",
    level: "warm-up",
    title: "Write a list of lines into a new file",
    hint: "Mode w creates or overwrites. Put a newline after each item.",
    prompt:
      "Write save_lines(lines) to create outing.txt and write each string in the list lines as its own line.",
    starter: `def save_lines(lines):
    pass
`,
    checks: ["open", "outing.txt", '"w"', "write"],
    model: `def save_lines(lines):
    with open("outing.txt", "w") as f:
        for line in lines:
            f.write(line + "\\n")
`,
  },
  {
    id: "file-bin-save",
    topic: "files",
    level: "board",
    title: "Dump records into a binary file",
    hint: "pickle.dump writes one object at a time. Use wb for a new file.",
    prompt:
      "records is a list of dictionaries. Write save_emp(records) to store each dictionary in emp.dat using pickle.",
    starter: `import pickle

def save_emp(records):
    pass
`,
    checks: ["pickle.dump", "emp.dat", "wb"],
    model: `import pickle

def save_emp(records):
    with open("emp.dat", "wb") as f:
        for rec in records:
            pickle.dump(rec, f)
`,
  },
  {
    id: "file-bin-show",
    topic: "files",
    level: "board",
    title: "Display every binary record",
    hint: "Keep calling pickle.load until EOFError. That error means the file has ended, not that the program failed.",
    prompt: "emp.dat was written with pickle.dump, one record at a time. Write show_emp() to print every record.",
    starter: `import pickle

def show_emp():
    pass
`,
    checks: ["pickle.load", "emp.dat", "rb", "EOFError"],
    model: `import pickle

def show_emp():
    with open("emp.dat", "rb") as f:
        try:
            while True:
                print(pickle.load(f))
        except EOFError:
            pass
`,
  },
  {
    id: "file-bin-search",
    topic: "files",
    level: "board",
    title: "Search a roll number in a binary file",
    hint: "Each record is [roll, name, marks]. Stop at the end of the file without crashing.",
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
    id: "file-bin-name",
    topic: "files",
    level: "board",
    title: "Search a binary file by name",
    hint: "These records are dictionaries with keys roll, name and marks. Compare names without caring about case. There may be more than one match.",
    prompt:
      "student.dat stores dictionaries {'roll', 'name', 'marks'} with pickle. Write search_name(name) to print every matching record, or Record not found.",
    starter: `import pickle

def search_name(name):
    pass
`,
    checks: ["pickle.load", "student.dat", "rb", "EOFError", "name", "Record not found"],
    model: `import pickle

def search_name(name):
    found = False
    with open("student.dat", "rb") as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec["name"].lower() == name.lower():
                    print(rec)
                    found = True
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
    title: "Change marks, then rewrite the file",
    hint: "Do not try to overwrite one record in the middle. Read everything, change the list, write the file again.",
    prompt:
      "student.dat stores [roll, name, marks] with pickle. Write update_marks(roll, new_marks) that changes the marks of that roll and saves the file.",
    starter: `import pickle

def update_marks(roll, new_marks):
    pass
`,
    checks: ["pickle.load", "pickle.dump", "rb", "wb", "EOFError"],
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
    id: "file-bin-delete",
    topic: "files",
    level: "board",
    title: "Delete one roll from a binary file",
    hint: "Keep every record except the one you were asked to remove. Write the kept records back with wb.",
    prompt:
      "student.dat stores [roll, name, marks]. Write delete_roll(roll) to remove that roll and save the remaining records.",
    starter: `import pickle

def delete_roll(roll):
    pass
`,
    checks: ["pickle.load", "pickle.dump", "EOFError", "wb", "!="],
    model: `import pickle

def delete_roll(roll):
    kept = []
    with open("student.dat", "rb") as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec[0] != roll:
                    kept.append(rec)
        except EOFError:
            pass
    with open("student.dat", "wb") as f:
        for rec in kept:
            pickle.dump(rec, f)
`,
  },
  {
    id: "file-bin-append",
    topic: "files",
    level: "board",
    title: "Append one record to a binary file",
    hint: "ab adds to the end. wb would erase the records already there.",
    prompt:
      "student.dat already contains pickled records. Write add_student(rec) to append one more record without deleting the old ones.",
    starter: `import pickle

def add_student(rec):
    pass
`,
    checks: ["pickle.dump", "student.dat", '"ab"'],
    traps: ['"wb"'],
    model: `import pickle

def add_student(rec):
    with open("student.dat", "ab") as f:
        pickle.dump(rec, f)
`,
  },
  {
    id: "file-bin-count",
    topic: "files",
    level: "board",
    title: "Count binary records above 90",
    hint: "The record is a dictionary. Test marks. Do not stop at the first match.",
    prompt:
      "student.dat stores {'roll', 'name', 'marks'}. Write count_high() to print how many records have marks greater than 90.",
    starter: `import pickle

def count_high():
    pass
`,
    checks: ["pickle.load", "EOFError", "marks", "> 90", "print"],
    model: `import pickle

def count_high():
    n = 0
    with open("student.dat", "rb") as f:
        try:
            while True:
                rec = pickle.load(f)
                if rec["marks"] > 90:
                    n += 1
        except EOFError:
            pass
    print(n)
`,
  },
  {
    id: "file-csv-search",
    topic: "files",
    level: "warm-up",
    title: "Find a password in a CSV file",
    hint: "Each row is user id, then password. Use the csv module.",
    prompt:
      "users.csv has rows user id, password, with no header. Write search_password(uid) that prints the password, or User not found.",
    starter: `import csv

def search_password(uid):
    pass
`,
    checks: ["csv.reader", "users.csv", "User not found"],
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
    id: "file-csv-write",
    topic: "files",
    level: "board",
    title: "Write a product CSV with a header",
    hint: "csv.writer. writerow for the header, writerows for the data. newline=\"\" avoids blank lines.",
    prompt:
      "rows is a list of [pid, name, price]. Write save_products(rows) to create product.csv with the header pid, name, price and then the rows.",
    starter: `import csv

def save_products(rows):
    pass
`,
    checks: ["csv.writer", "product.csv", "newline", "writerow", "writerows"],
    model: `import csv

def save_products(rows):
    with open("product.csv", "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["pid", "name", "price"])
        writer.writerows(rows)
`,
  },
  {
    id: "file-csv-dict",
    topic: "files",
    level: "board",
    title: "Filter a CSV by class",
    hint: "DictReader uses the header row as keys. Compare the Class column.",
    prompt:
      "student.csv has the header Roll, Name, Class, Marks. Write show_class(cls) to print Name and Marks of every student in that class.",
    starter: `import csv

def show_class(cls):
    pass
`,
    checks: ["csv.DictReader", "student.csv", "Class", "Name", "Marks"],
    model: `import csv

def show_class(cls):
    with open("student.csv", newline="") as f:
        for row in csv.DictReader(f):
            if row["Class"] == cls:
                print(row["Name"], row["Marks"])
`,
  },
];
