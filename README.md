# PreBoard Lab

Practice desk for the CBSE Class 12 Computer Science practical. One hundred questions, twenty-five in each topic, written as different variants rather than one pattern repeated.

- SQL: filter, sort, `BETWEEN`, `LIKE`, `IN`, aggregates, `GROUP BY`, `HAVING`, join, subquery, `CREATE`, `INSERT`, `UPDATE`, `DELETE`, `ALTER`
- Stack: list implementation, underflow, two stacks, search and restore, palindrome, dictionaries and tuples
- Files: text, pickle create / search / update / delete / append, CSV reader, writer and `DictReader`
- Python–MySQL: connect, create, insert, `executemany`, select, update, delete, alter, drop, commit

The practical gives one program. There is no choice, so the set walks every shape that paper can ask. Next and Previous move through the topic in order.

The published site is [kaustav74.github.io/preboard-lab](https://kaustav74.github.io/preboard-lab/). That copy marks answers in the browser. **Generate a new one** on the lab server writes a fresh question when `XAI_API_KEY` is set.

## Run

```bash
npm install
npm run dev
```

The app serves on port 8080.
