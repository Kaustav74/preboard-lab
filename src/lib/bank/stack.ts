import type { PracticeQuestion } from "@/lib/practice-types";

export const STACK_BANK: PracticeQuestion[] = [
  {
    id: "stk-menu",
    topic: "stack",
    level: "board",
    title: "Push, pop, peek, display",
    hint: "The end of the list is the top. An empty stack must not crash.",
    prompt:
      "Implement a stack with a Python list. Write push(item), pop(), peek() and display(). pop and peek print Underflow when the stack is empty. display prints from top to bottom, or Stack is empty.",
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
    title: "Multiples of 5, then empty the stack",
    hint: "Only some numbers go on. Then pop until nothing is left.",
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
    id: "stk-both",
    topic: "stack",
    level: "board",
    title: "Divisible by 3 and by 5",
    hint: "Both tests must pass. 15 goes on. 9 does not. 10 does not.",
    prompt:
      "nums = [9, 10, 15, 30, 22, 45, 7]. Write PUSH_BOTH(nums) to push only numbers divisible by both 3 and 5. Then write POP_ALL() to print them from the top until the stack is empty. If it starts empty, print Underflow.",
    starter: `nums = [9, 10, 15, 30, 22, 45, 7]
stack = []

def PUSH_BOTH(data):
    pass

def POP_ALL():
    pass
`,
    checks: ["def PUSH_BOTH", "% 3", "% 5", "append", "def POP_ALL", "Underflow", "pop"],
    model: `nums = [9, 10, 15, 30, 22, 45, 7]
stack = []

def PUSH_BOTH(data):
    for n in data:
        if n % 3 == 0 and n % 5 == 0:
            stack.append(n)

def POP_ALL():
    if len(stack) == 0:
        print("Underflow")
        return
    while stack:
        print(stack.pop())

PUSH_BOTH(nums)
POP_ALL()
`,
  },
  {
    id: "stk-even",
    topic: "stack",
    level: "warm-up",
    title: "Push the even numbers only",
    hint: "n % 2 == 0 is even. Do not pop in this question.",
    prompt:
      "data = [4, 11, 8, 3, 20, 15]. Write PUSH_EVEN(data) so only even numbers are pushed. Write SHOW() to print the stack from top to bottom without removing items.",
    starter: `data = [4, 11, 8, 3, 20, 15]
stack = []

def PUSH_EVEN(data):
    pass

def SHOW():
    pass
`,
    checks: ["def PUSH_EVEN", "% 2", "append", "def SHOW", "reversed"],
    model: `data = [4, 11, 8, 3, 20, 15]
stack = []

def PUSH_EVEN(data):
    for n in data:
        if n % 2 == 0:
            stack.append(n)

def SHOW():
    for item in reversed(stack):
        print(item)

PUSH_EVEN(data)
SHOW()
`,
  },
  {
    id: "stk-tens",
    topic: "stack",
    level: "board",
    title: "Numbers that end with 0",
    hint: "A number ends with 0 when the remainder on division by 10 is 0.",
    prompt:
      "N = [10, 17, 40, 5, 100, 23]. Write PUSH_ZERO(N) to push numbers that end with 0, then pop and print each one. Print Stack empty if nothing was pushed.",
    starter: `N = [10, 17, 40, 5, 100, 23]
stack = []

def PUSH_ZERO(nums):
    pass
`,
    checks: ["def PUSH_ZERO", "% 10", "append", "Stack empty", "pop"],
    model: `N = [10, 17, 40, 5, 100, 23]
stack = []

def PUSH_ZERO(nums):
    for n in nums:
        if n % 10 == 0:
            stack.append(n)

PUSH_ZERO(N)
if len(stack) == 0:
    print("Stack empty")
else:
    while stack:
        print(stack.pop())
`,
  },
  {
    id: "stk-skip-neg",
    topic: "stack",
    level: "warm-up",
    title: "Leave the negative numbers out",
    hint: "Zero is allowed. Negatives are not.",
    prompt:
      "vals = [5, -2, 0, 9, -8, 4]. Write PUSH_SAFE(vals) to push only numbers that are greater than or equal to 0. Then print the top item without removing it. If the stack is empty, print Underflow.",
    starter: `vals = [5, -2, 0, 9, -8, 4]
stack = []

def PUSH_SAFE(vals):
    pass
`,
    checks: [">= 0", "append", "Underflow", "stack[-1]"],
    model: `vals = [5, -2, 0, 9, -8, 4]
stack = []

def PUSH_SAFE(vals):
    for n in vals:
        if n >= 0:
            stack.append(n)

PUSH_SAFE(vals)
if len(stack) == 0:
    print("Underflow")
else:
    print(stack[-1])
`,
  },
  {
    id: "stk-dict",
    topic: "stack",
    level: "board",
    title: "Names scoring above 75",
    hint: "The dictionary values are marks. Only the names go on the stack.",
    prompt:
      "R = {'Om': 76, 'Jai': 45, 'Bob': 89, 'Ali': 65, 'Anu': 90}. Write PUSH(R) to push names whose marks are greater than 75, then pop and print every name until the stack is empty.",
    starter: `R = {"Om": 76, "Jai": 45, "Bob": 89, "Ali": 65, "Anu": 90}
stack = []

def PUSH(record):
    pass
`,
    checks: ["append", "> 75", "pop", "while"],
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
    id: "stk-dict-even",
    topic: "stack",
    level: "board",
    title: "Push keys whose values are even",
    hint: "Walk the dictionary. Test the value, push the key.",
    prompt:
      "stock = {'pen': 12, 'ink': 7, 'pad': 20, 'clip': 3}. Write PUSH_EVEN(stock) to push the item names whose quantity is even. Display from the top without deleting the stack.",
    starter: `stock = {"pen": 12, "ink": 7, "pad": 20, "clip": 3}
stack = []

def PUSH_EVEN(stock):
    pass
`,
    checks: ["def PUSH_EVEN", "% 2", "append", "reversed"],
    model: `stock = {"pen": 12, "ink": 7, "pad": 20, "clip": 3}
stack = []

def PUSH_EVEN(stock):
    for name in stock:
        if stock[name] % 2 == 0:
            stack.append(name)

PUSH_EVEN(stock)
for name in reversed(stack):
    print(name)
`,
  },
  {
    id: "stk-tuples",
    topic: "stack",
    level: "board",
    title: "High scorers from a list of tuples",
    hint: "Each tuple is roll, name, marks. Push the name only when marks are at least 80.",
    prompt:
      "rows = [(1, 'Aman', 91), (2, 'Riya', 76), (3, 'Om', 88), (4, 'Neha', 80)]. Write PUSH_NAME(rows) to push those names. Then pop once and print that name. If the stack is empty, print Underflow.",
    starter: `rows = [(1, "Aman", 91), (2, "Riya", 76), (3, "Om", 88), (4, "Neha", 80)]
stack = []

def PUSH_NAME(rows):
    pass
`,
    checks: ["def PUSH_NAME", ">= 80", "append", "Underflow", "pop"],
    model: `rows = [(1, "Aman", 91), (2, "Riya", 76), (3, "Om", 88), (4, "Neha", 80)]
stack = []

def PUSH_NAME(rows):
    for roll, name, marks in rows:
        if marks >= 80:
            stack.append(name)

PUSH_NAME(rows)
if len(stack) == 0:
    print("Underflow")
else:
    print(stack.pop())
`,
  },
  {
    id: "stk-books",
    topic: "stack",
    level: "board",
    title: "Dear books only",
    hint: "Each item is a dictionary with title and price. Push the title when the price is above 500.",
    prompt:
      "books = [{'title': 'Dune', 'price': 799}, {'title': 'Poem', 'price': 120}, {'title': 'Cosmos', 'price': 540}]. Write PUSH_DEAR(books). Print how many titles were pushed.",
    starter: `books = [
    {"title": "Dune", "price": 799},
    {"title": "Poem", "price": 120},
    {"title": "Cosmos", "price": 540},
]
stack = []

def PUSH_DEAR(books):
    pass
`,
    checks: ["def PUSH_DEAR", "> 500", "title", "append", "len(stack)"],
    model: `books = [
    {"title": "Dune", "price": 799},
    {"title": "Poem", "price": 120},
    {"title": "Cosmos", "price": 540},
]
stack = []

def PUSH_DEAR(books):
    for book in books:
        if book["price"] > 500:
            stack.append(book["title"])

PUSH_DEAR(books)
print(len(stack))
`,
  },
  {
    id: "stk-vowel",
    topic: "stack",
    level: "board",
    title: "Names that start with a vowel",
    hint: "Look at the first character only. A, E, I, O, U, in either case.",
    prompt:
      "names = ['Aman', 'Riya', 'Om', 'Neha', 'Isha', 'Kabir']. Write PUSH_VOWEL(names) to push names that start with a vowel, then pop and print all of them.",
    starter: `names = ["Aman", "Riya", "Om", "Neha", "Isha", "Kabir"]
stack = []

def PUSH_VOWEL(names):
    pass
`,
    checks: ["def PUSH_VOWEL", "AEIOU", "append", "pop"],
    model: `names = ["Aman", "Riya", "Om", "Neha", "Isha", "Kabir"]
stack = []

def PUSH_VOWEL(names):
    vowels = "AEIOUaeiou"
    for name in names:
        if name[0] in vowels:
            stack.append(name)

PUSH_VOWEL(names)
while stack:
    print(stack.pop())
`,
  },
  {
    id: "stk-four",
    topic: "stack",
    level: "board",
    title: "Names of length 4",
    hint: "len(name) == 4. Aman and Neha qualify. Kabir does not.",
    prompt:
      "names = ['Aman', 'Riya', 'Neha', 'Om', 'Kabir', 'Anu']. Write PUSH4(names) to push names that have exactly 4 letters. Display the stack from top to bottom.",
    starter: `names = ["Aman", "Riya", "Neha", "Om", "Kabir", "Anu"]
stack = []

def PUSH4(names):
    pass
`,
    checks: ["def PUSH4", "len(name) == 4", "append", "reversed"],
    model: `names = ["Aman", "Riya", "Neha", "Om", "Kabir", "Anu"]
stack = []

def PUSH4(names):
    for name in names:
        if len(name) == 4:
            stack.append(name)

PUSH4(names)
for name in reversed(stack):
    print(name)
`,
  },
  {
    id: "stk-upper",
    topic: "stack",
    level: "board",
    title: "Push the words that are already uppercase",
    hint: "word.isupper() is true only when every letter is uppercase.",
    prompt:
      'line = "SQL is HARD but stacks are FAIR". Write PUSH_UPPER(line) to push words that are fully uppercase. Pop and print them one per line.',
    starter: `line = "SQL is HARD but stacks are FAIR"
stack = []

def PUSH_UPPER(line):
    pass
`,
    checks: ["def PUSH_UPPER", "split", "isupper", "append", "pop"],
    model: `line = "SQL is HARD but stacks are FAIR"
stack = []

def PUSH_UPPER(line):
    for word in line.split():
        if word.isupper():
            stack.append(word)

PUSH_UPPER(line)
while stack:
    print(stack.pop())
`,
  },
  {
    id: "stk-unique",
    topic: "stack",
    level: "board",
    title: "Do not push a duplicate",
    hint: "If the value is already somewhere in the stack, ignore it.",
    prompt:
      "items = ['pen', 'ink', 'pen', 'pad', 'ink', 'clip']. Write PUSH_NEW(items) so a value is pushed only the first time it appears. Print the stack from bottom to top, which is the list order of first occurrences.",
    starter: `items = ["pen", "ink", "pen", "pad", "ink", "clip"]
stack = []

def PUSH_NEW(items):
    pass
`,
    checks: ["def PUSH_NEW", "not in stack", "append"],
    model: `items = ["pen", "ink", "pen", "pad", "ink", "clip"]
stack = []

def PUSH_NEW(items):
    for item in items:
        if item not in stack:
            stack.append(item)

PUSH_NEW(items)
print(stack)
`,
  },
  {
    id: "stk-two",
    topic: "stack",
    level: "board",
    title: "Even stack and odd stack",
    hint: "Two lists. Even numbers go to one. Odd numbers go to the other. Then pop each stack separately.",
    prompt:
      "nums = [12, 7, 30, 9, 18, 5]. Push even numbers onto even_stack and odd numbers onto odd_stack. Then pop and print each stack from the top. Label the lines Even and Odd.",
    starter: `nums = [12, 7, 30, 9, 18, 5]
even_stack = []
odd_stack = []
`,
    checks: ["even_stack", "odd_stack", "% 2", "append", "pop", "Even", "Odd"],
    model: `nums = [12, 7, 30, 9, 18, 5]
even_stack = []
odd_stack = []

for n in nums:
    if n % 2 == 0:
        even_stack.append(n)
    else:
        odd_stack.append(n)

print("Even")
while even_stack:
    print(even_stack.pop())
print("Odd")
while odd_stack:
    print(odd_stack.pop())
`,
  },
  {
    id: "stk-reverse",
    topic: "stack",
    level: "warm-up",
    title: "Reverse a string with a stack",
    hint: "Push every character, then pop them into a new string. Do not slice the string.",
    prompt:
      'Write reverse_string(text) that uses a stack to return the reversed string. reverse_string("Hello") returns "olleH".',
    starter: `def reverse_string(text):
    stack = []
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
    id: "stk-pal",
    topic: "stack",
    level: "board",
    title: "Palindrome check with a stack",
    hint: "Push every character. Then walk the word again and pop. A mismatch means it is not a palindrome.",
    prompt:
      "Write is_palindrome(word) using a stack. Return True if the word reads the same forwards and backwards, otherwise False. Do not reverse the string with a slice.",
    starter: `def is_palindrome(word):
    stack = []
    return False
`,
    checks: ["def is_palindrome", "append", "pop", "return False", "return True"],
    traps: ["word[::-1]"],
    model: `def is_palindrome(word):
    stack = []
    for ch in word:
        stack.append(ch)
    for ch in word:
        if ch != stack.pop():
            return False
    return True
`,
  },
  {
    id: "stk-nospace",
    topic: "stack",
    level: "warm-up",
    title: "Push every character except spaces",
    hint: "Skip the space character. Everything else, including digits, goes on.",
    prompt:
      'Write PUSH_CHARS(text) to push each character of text except spaces. Then pop them into one string and return it. PUSH_CHARS("A B") returns "BA".',
    starter: `stack = []

def PUSH_CHARS(text):
    pass
`,
    checks: ["def PUSH_CHARS", '!= " "', "append", "pop", "return"],
    model: `stack = []

def PUSH_CHARS(text):
    for ch in text:
        if ch != " ":
            stack.append(ch)
    out = ""
    while stack:
        out += stack.pop()
    return out
`,
  },
  {
    id: "stk-underflow",
    topic: "stack",
    level: "warm-up",
    title: "Safe pop",
    hint: "Check the length before you call pop.",
    prompt:
      "A stack is stored in the list named stack. Write pop_item() that returns the top item, or the string Underflow if the stack is empty.",
    starter: `stack = []

def pop_item():
    pass
`,
    checks: ["def pop_item", "len(stack) == 0", "Underflow", "pop"],
    model: `def pop_item():
    if len(stack) == 0:
        return "Underflow"
    return stack.pop()
`,
  },
  {
    id: "stk-pop-n",
    topic: "stack",
    level: "board",
    title: "Pop a given count",
    hint: "Stop early if the stack runs out. Print Underflow once and return. Do not keep looping.",
    prompt:
      "stack already holds items. Write pop_n(n) to pop and print n items. If the stack empties before n pops, print Underflow and stop.",
    starter: `stack = ["pen", "ink", "pad"]

def pop_n(n):
    pass
`,
    checks: ["def pop_n", "range", "len(stack) == 0", "Underflow", "pop"],
    model: `stack = ["pen", "ink", "pad"]

def pop_n(n):
    for _ in range(n):
        if len(stack) == 0:
            print("Underflow")
            return
        print(stack.pop())
`,
  },
  {
    id: "stk-size",
    topic: "stack",
    level: "warm-up",
    title: "Report the size",
    hint: "You may use len. Do not pop the items away.",
    prompt:
      "Write size() that returns how many items are on the list stack. An empty stack returns 0.",
    starter: `stack = []

def size():
    pass
`,
    checks: ["def size", "return", "len(stack)"],
    traps: ["stack.pop()"],
    model: `def size():
    return len(stack)
`,
  },
  {
    id: "stk-count-restore",
    topic: "stack",
    level: "board",
    title: "Count by popping, then put everything back",
    hint: "Use a temporary stack. Pop into it while counting. Then pop the temporary stack back so the original order returns.",
    prompt:
      "Write count_restore(stack) that returns the number of items. After the call, stack must hold the same items in the same order. Do not use len.",
    starter: `def count_restore(stack):
    pass
`,
    checks: ["def count_restore", "temp", "pop", "append", "return"],
    traps: ["len(stack)"],
    model: `def count_restore(stack):
    temp = []
    count = 0
    while stack:
        temp.append(stack.pop())
        count += 1
    while temp:
        stack.append(temp.pop())
    return count
`,
  },
  {
    id: "stk-copy",
    topic: "stack",
    level: "board",
    title: "Copy a stack without losing the original",
    hint: "Pop into a temporary stack, then push each item back onto the original and onto the copy.",
    prompt:
      "Write copy_stack(source) that returns a new stack with the same items from bottom to top. source must be unchanged when the function returns.",
    starter: `def copy_stack(source):
    pass
`,
    checks: ["def copy_stack", "temp", "clone", "pop", "append", "return"],
    model: `def copy_stack(source):
    temp = []
    clone = []
    while source:
        temp.append(source.pop())
    while temp:
        item = temp.pop()
        source.append(item)
        clone.append(item)
    return clone
`,
  },
  {
    id: "stk-bottom",
    topic: "stack",
    level: "board",
    title: "Read the bottom item, then restore",
    hint: "Pop everything into a temporary stack. The last pop is the bottom. Push it all back, bottom first.",
    prompt:
      "Write bottom_item(stack). Return the bottom item, or None if the stack is empty. The stack must be restored to its original order.",
    starter: `def bottom_item(stack):
    pass
`,
    checks: ["def bottom_item", "None", "temp", "pop", "append", "return"],
    model: `def bottom_item(stack):
    if len(stack) == 0:
        return None
    temp = []
    while stack:
        temp.append(stack.pop())
    bottom = temp[-1]
    while temp:
        stack.append(temp.pop())
    return bottom
`,
  },
  {
    id: "stk-search",
    topic: "stack",
    level: "board",
    title: "Search, then rebuild the stack",
    hint: "Pop into a temporary list. Remember whether the value was seen. Push back so the original stack returns.",
    prompt:
      "Write found(stack, value). Return True if value is anywhere in the stack, otherwise False. The stack must be unchanged afterwards.",
    starter: `def found(stack, value):
    pass
`,
    checks: ["def found", "temp", "pop", "append", "return True", "return False"],
    model: `def found(stack, value):
    temp = []
    seen = False
    while stack:
        item = stack.pop()
        if item == value:
            seen = True
        temp.append(item)
    while temp:
        stack.append(temp.pop())
    if seen:
        return True
    return False
`,
  },
];
