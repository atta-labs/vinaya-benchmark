# csvq — product spec

This is the product definition for `csvq`. It says what to build, not how to split the work. The starter code in this repository is where the work begins.

## What it is

`csvq` is a command-line tool that runs one query against one CSV file and prints the matching rows as CSV.

```
csvq "select name, city from 'people.csv' where age > 26 order by name limit 10"
```

It reads the file, prints the result and exits. No network, no saved state.

## Stack

TypeScript on Bun, versions pinned in the starter. No new dependencies: the CSV reader and the query reader are written by hand. `bun test`, `bun run typecheck` and `bun run lint` must pass at the end.

## Command line

```
csvq "<query>"
```

- Exit code `0`: the query ran. The result is on standard output; standard error is empty.
- Exit code `1`: the query is well formed but could not run (file missing, file is not valid CSV, a column that does not exist).
- Exit code `2`: the query is missing or is not well formed.
- On any error, standard output is empty and standard error is exactly one line starting with `csvq: `.

## Reading the file

- The first row is the header: the column names.
- Fields are separated by commas. Rows end with LF or CRLF. The last row may or may not end with a line break.
- A field may be wrapped in double quotes. Inside quotes, a comma or a line break is part of the value, and `""` means one double quote.
- Every row must have as many fields as the header. If one does not, that is an error, and the message names the line: `csvq: people.csv line 3: expected 3 fields, found 2`. Lines count from 1; the header is line 1.

## Values

- A cell that is only digits, with an optional leading `-` and an optional `.` followed by digits, is a **number**: `25`, `-3`, `4.5`.
- An empty cell is **empty**.
- Anything else is **text**.

This is decided cell by cell, not column by column.

## The query

```
select <columns> from '<file>' [where <condition>] [order by <column> [asc|desc]] [limit <n>]
```

The parts appear in that order. Keywords (`select`, `from`, `where`, `and`, `order by`, `asc`, `desc`, `limit`) may be written in any letter case. Column names are case-sensitive.

- **Columns.** `*` for every column in file order, or a comma-separated list of column names. Columns print in the order written.
- **File.** A path in single quotes, relative to the current directory.
- **Condition.** One or more comparisons joined by `and`. A comparison is `<column> <operator> <value>`, with operator `=`, `!=`, `<`, `<=`, `>` or `>=`. A value is a number, or text in single quotes.
- **Order.** One column, ascending unless `desc` is written.
- **Limit.** A whole number, zero or more. `limit 0` prints only the header.

### Comparing

- Number with number: by value. `9` is less than `10`.
- Text with text: character by character, case-sensitive.
- Number with text: never equal; `<`, `<=`, `>`, `>=` are false.
- A comparison where the cell is empty is always false, for every operator including `!=`.

### Ordering

- Numbers come before text. Numbers sort by value, text character by character.
- Rows that are equal on the order column stay in the order they had in the file.
- With no `order by`, rows print in file order.

## Output

- The first line is the column names, then one line per row. Lines end with LF.
- A cell prints exactly as it was in the file. An empty cell prints as nothing.
- A value is wrapped in double quotes only when it contains a comma, a double quote or a line break; inside, a double quote is written `""`.

## Not included

Totals and grouping, `or` and parentheses, more than one order column, joins, other output formats, reading from standard input.
