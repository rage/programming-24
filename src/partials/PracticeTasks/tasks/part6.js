// Practice tasks for Part 6. See tasks/README.md for the format.
// "setup" code runs before each check, e.g. to create the files a task reads.
const numbersFile = `with open("numbers.txt", "w") as f:
    f.write("5\\n12\\n-3\\n8\\n")`

const studentsFile = `with open("students.csv", "w") as f:
    f.write("name;points\\nAnna;27\\nBen;34\\nCarla;19\\n")`

const tasks = [
  {
    id: "p6-sum-file",
    title: "Sum of a file",
    difficulty: "easy",
    description: `
The file \`numbers.txt\` contains one integer on each line. Write a function \`sum_of_file(filename)\` which reads the file and returns the sum of the numbers.

When you press _Run_, an example \`numbers.txt\` file is created for you.`,
    setup: numbersFile,
    examples: [
      `>>> print(sum_of_file("numbers.txt"))
22`,
    ],
    starter: `def sum_of_file(filename):
    pass

if __name__ == "__main__":
    print(sum_of_file("numbers.txt"))
`,
    tests: [
      {
        after: 'print(sum_of_file("numbers.txt"))',
        exact: true,
        expect: ["22"],
      },
      {
        name: "works with another file",
        setup: `with open("other.txt", "w") as f:\n    f.write("1\\n2\\n3\\n")`,
        after: 'print(sum_of_file("other.txt"))',
        exact: true,
        expect: ["6"],
      },
    ],
    hint: "Open the file with `with open(filename) as file:` and loop over its lines. Remember to convert each line with `int(...)`.",
    solution: `def sum_of_file(filename):
    total = 0
    with open(filename) as file:
        for line in file:
            total += int(line)
    return total`,
  },
  {
    id: "p6-best-student",
    title: "Best student",
    difficulty: "medium",
    description: `
The file \`students.csv\` contains a header line and then one line for each student, in the format \`name;points\`. Write a function \`best_student(filename)\` which returns the name of the student with the most points.`,
    setup: studentsFile,
    examples: [
      `>>> print(best_student("students.csv"))
Ben`,
    ],
    starter: `def best_student(filename):
    pass

if __name__ == "__main__":
    print(best_student("students.csv"))
`,
    tests: [
      {
        after: 'print(best_student("students.csv"))',
        exact: true,
        expect: ["Ben"],
      },
      {
        setup: `with open("s.csv", "w") as f:\n    f.write("name;points\\nZoe;40\\nYan;12\\n")`,
        after: 'print(best_student("s.csv"))',
        exact: true,
        expect: ["Zoe"],
      },
    ],
    hint: 'Skip the header line. `line.strip().split(";")` splits a line into its parts.',
    solution: `def best_student(filename):
    best_name = None
    best_points = None
    with open(filename) as file:
        for line in file:
            parts = line.strip().split(";")
            if parts[0] == "name":
                continue
            points = int(parts[1])
            if best_points is None or points > best_points:
                best_name = parts[0]
                best_points = points
    return best_name`,
  },
  {
    id: "p6-write-shopping-list",
    title: "Write a shopping list",
    difficulty: "medium",
    description: `
Write a function \`write_list(filename, items)\` which writes each item of the list on its own line in the given file, numbered as in the example. If the file already exists, it is overwritten.`,
    examples: [
      `>>> write_list("shopping.txt", ["milk", "bread"])
The file shopping.txt now contains:
1. milk
2. bread`,
    ],
    starter: `def write_list(filename, items):
    pass
`,
    tests: [
      {
        after:
          'write_list("shopping.txt", ["milk", "bread"])\nprint(open("shopping.txt").read())',
        exact: true,
        expect: ["1. milk", "2. bread"],
      },
      {
        name: "the old contents are replaced",
        after:
          'write_list("a.txt", ["x", "y", "z"])\nwrite_list("a.txt", ["only"])\nprint(open("a.txt").read())',
        exact: true,
        expect: ["1. only"],
      },
    ],
    hint: 'Open the file in write mode: `open(filename, "w")`. Remember to add `\\n` at the end of each line.',
    solution: `def write_list(filename, items):
    with open(filename, "w") as file:
        number = 1
        for item in items:
            file.write(f"{number}. {item}\\n")
            number += 1`,
  },
  {
    id: "p6-read-integer",
    title: "Ask until it's a number",
    difficulty: "medium",
    description: `
Write a program which asks the user for an integer until the input really is an integer. After each invalid input it prints \`That was not an integer\`. Finally it prints the number multiplied by two.`,
    examples: [
      `Integer: **five**
That was not an integer
Integer: **4.5**
That was not an integer
Integer: **5**
Doubled: 10`,
    ],
    starter: ``,
    tests: [
      {
        input: ["five", "4.5", "5"],
        exact: true,
        expect: [
          "That was not an integer",
          "That was not an integer",
          "Doubled: 10",
        ],
      },
      { input: ["-7"], exact: true, expect: ["Doubled: -14"] },
    ],
    requires: [
      { pattern: "\\btry\\s*:", message: "Use try and except in this task." },
    ],
    hint: '`int("five")` raises a `ValueError`. Catch it with `try:` ... `except ValueError:`.',
    solution: `while True:
    try:
        number = int(input("Integer: "))
        break
    except ValueError:
        print("That was not an integer")
print(f"Doubled: {number * 2}")`,
  },
  {
    id: "p6-safe-average",
    title: "Safe average",
    difficulty: "challenge",
    description: `
Write a function \`average_of_file(filename)\` which returns the average of the integers in a file (one per line). The function must never crash:

- if the file does not exist, it returns \`None\`
- lines that are not integers are skipped
- if there are no valid numbers, it returns \`0\``,
    setup: `with open("data.txt", "w") as f:\n    f.write("10\\nabc\\n20\\n\\n30\\n")`,
    examples: [
      `>>> print(average_of_file("data.txt"))
20.0
>>> print(average_of_file("missing.txt"))
None`,
    ],
    starter: `def average_of_file(filename):
    pass
`,
    tests: [
      {
        after: 'print(average_of_file("data.txt"))',
        exact: true,
        expect: ["20.0"],
      },
      {
        after: 'print(average_of_file("missing.txt"))',
        exact: true,
        expect: ["None"],
      },
      {
        setup: `with open("bad.txt", "w") as f:\n    f.write("x\\ny\\n")`,
        after: 'print(average_of_file("bad.txt"))',
        exact: true,
        expect: ["0"],
      },
    ],
    hint: "Catch `FileNotFoundError` when opening the file, and `ValueError` when converting a line.",
    solution: `def average_of_file(filename):
    numbers = []
    try:
        with open(filename) as file:
            for line in file:
                try:
                    numbers.append(int(line))
                except ValueError:
                    pass
    except FileNotFoundError:
        return None
    if len(numbers) == 0:
        return 0
    return sum(numbers) / len(numbers)`,
  },
]

export default tasks
