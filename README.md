# PreBoard Lab

Practice desk for the CBSE Class 12 Computer Science practical. One hundred questions, twenty-five in each topic, written as different variants rather than one pattern repeated.

- SQL: filter, sort, `BETWEEN`, `LIKE`, `IN`, aggregates, `GROUP BY`, `HAVING`, join, subquery, `CREATE`, `INSERT`, `UPDATE`, `DELETE`, `ALTER`
- Stack: list implementation, underflow, two stacks, search and restore, palindrome, dictionaries and tuples
- Files: text, pickle create / search / update / delete / append, CSV reader, writer and `DictReader`
- Python–MySQL: connect, create, insert, `executemany`, select, update, delete, alter, drop, commit

The practical gives one program. There is no choice, so the set walks every shape that paper can ask. Next and Previous move through the topic in order.

Write an answer and check it. The marker lists what is wrong and how to fix it. **Generate a new one** writes a fresh question in the same style when `XAI_API_KEY` is available on the server. Without that key, marking is a pattern check against the model answer.

## Run

```bash
npm install
npm run dev
```

The app serves on port 8080.
