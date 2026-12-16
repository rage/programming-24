// Practice tasks for Part 5. See tasks/README.md for the format.
const tasks = [
  {
    id: "p5-row-sums",
    title: "Row sums",
    difficulty: "easy",
    description: `
Write a function \`row_sums(matrix)\` which takes a two-dimensional list (a list of lists of integers) and returns a list containing the sum of each row.`,
    examples: [
      `>>> print(row_sums([[1, 2, 3], [4, 5, 6]]))
[6, 15]`,
    ],
    starter: `def row_sums(matrix):
    pass
`,
    tests: [
      {
        after: "print(row_sums([[1, 2, 3], [4, 5, 6]]))",
        exact: true,
        expect: ["[6, 15]"],
      },
      {
        after: "print(row_sums([[10], [], [-1, 1]]))",
        exact: true,
        expect: ["[10, 0, 0]"],
      },
    ],
    solution: `def row_sums(matrix):
    sums = []
    for row in matrix:
        sums.append(sum(row))
    return sums`,
  },
  {
    id: "p5-double-in-place",
    title: "Double the items",
    difficulty: "medium",
    description: `
Write a function \`double_items(numbers)\` which doubles every item in the list it is given. The function **modifies the original list** and does not return anything.`,
    examples: [
      `>>> values = [1, 5, 10]
>>> double_items(values)
>>> print(values)
[2, 10, 20]`,
    ],
    starter: `def double_items(numbers):
    pass
`,
    tests: [
      {
        name: "the original list changes",
        after: "values = [1, 5, 10]\ndouble_items(values)\nprint(values)",
        exact: true,
        expect: ["[2, 10, 20]"],
      },
      {
        name: "nothing is returned",
        after: "values = [3]\nprint(double_items(values))\nprint(values)",
        exact: true,
        expect: ["None", "[6]"],
      },
    ],
    hint: "Loop over the indexes: `for i in range(len(numbers)):` and assign `numbers[i] = ...`. Creating a new list does not change the original one.",
    solution: `def double_items(numbers):
    for i in range(len(numbers)):
        numbers[i] *= 2`,
  },
  {
    id: "p5-word-count",
    title: "Word counts",
    difficulty: "medium",
    description: `
Write a function \`count_words(text)\` which returns a dictionary. The keys are the words of the text in lowercase and the values tell how many times each word appears.`,
    examples: [
      `>>> print(count_words("the cat and the hat"))
{'the': 2, 'cat': 1, 'and': 1, 'hat': 1}`,
    ],
    starter: `def count_words(text):
    pass
`,
    tests: [
      {
        after: 'print(count_words("the cat and the hat"))',
        exact: true,
        expect: ["{'the': 2, 'cat': 1, 'and': 1, 'hat': 1}"],
      },
      {
        after: 'print(count_words("Yes yes YES no"))',
        exact: true,
        expect: ["{'yes': 3, 'no': 1}"],
      },
      { after: 'print(count_words(""))', exact: true, expect: ["{}"] },
    ],
    hint: "Check `if word in counts:` before increasing a count; otherwise set it to 1.",
    solution: `def count_words(text):
    counts = {}
    for word in text.lower().split():
        if word in counts:
            counts[word] += 1
        else:
            counts[word] = 1
    return counts`,
  },
  {
    id: "p5-phone-book",
    title: "Phone book",
    difficulty: "medium",
    description: `
Write a phone book program which keeps the names and numbers in a dictionary. The program repeatedly asks for a command:

- \`1\` adds a name and a number
- \`2\` searches for a number by name (prints \`unknown\` if the name is not in the phone book)
- \`3\` quits and prints \`Bye!\``,
    examples: [
      `Command (1 add, 2 search, 3 quit): **1**
Name: **Pia**
Number: **040-1234**
Command (1 add, 2 search, 3 quit): **2**
Name: **Pia**
040-1234
Command (1 add, 2 search, 3 quit): **2**
Name: **Leo**
unknown
Command (1 add, 2 search, 3 quit): **3**
Bye!`,
    ],
    starter: `phone_book = {}
`,
    tests: [
      {
        input: ["1", "Pia", "040-1234", "2", "Pia", "2", "Leo", "3"],
        exact: true,
        expect: ["040-1234", "unknown", "Bye!"],
      },
      {
        name: "adding the same name again replaces the number",
        input: ["1", "Ann", "111", "1", "Ann", "222", "2", "Ann", "3"],
        exact: true,
        expect: ["222", "Bye!"],
      },
    ],
    solution: `phone_book = {}
while True:
    command = input("Command (1 add, 2 search, 3 quit): ")
    if command == "1":
        name = input("Name: ")
        number = input("Number: ")
        phone_book[name] = number
    elif command == "2":
        name = input("Name: ")
        if name in phone_book:
            print(phone_book[name])
        else:
            print("unknown")
    elif command == "3":
        print("Bye!")
        break`,
  },
  {
    id: "p5-min-max",
    title: "Smallest and largest",
    difficulty: "easy",
    description: `
Write a function \`min_max(numbers)\` which returns a **tuple** containing the smallest and the largest item of a list.`,
    examples: [
      `>>> print(min_max([4, -2, 9, 0]))
(-2, 9)`,
    ],
    starter: `def min_max(numbers):
    pass
`,
    tests: [
      {
        after: "print(min_max([4, -2, 9, 0]))",
        exact: true,
        expect: ["(-2, 9)"],
      },
      { after: "print(min_max([7]))", exact: true, expect: ["(7, 7)"] },
      {
        after: "print(type(min_max([1, 2])).__name__)",
        exact: true,
        expect: ["tuple"],
        name: "returns a tuple",
      },
    ],
    solution: `def min_max(numbers):
    return (min(numbers), max(numbers))`,
  },
  {
    id: "p5-invert",
    title: "Invert a dictionary",
    difficulty: "challenge",
    description: `
Write a function \`invert(dictionary)\` which returns a **new** dictionary where the keys and values have swapped places. The original dictionary must not change. You can assume all values are different.`,
    examples: [
      `>>> codes = {"FI": "Finland", "SE": "Sweden"}
>>> print(invert(codes))
{'Finland': 'FI', 'Sweden': 'SE'}`,
    ],
    starter: `def invert(dictionary):
    pass
`,
    tests: [
      {
        after:
          'codes = {"FI": "Finland", "SE": "Sweden"}\nprint(invert(codes))',
        exact: true,
        expect: ["{'Finland': 'FI', 'Sweden': 'SE'}"],
      },
      {
        name: "the original stays the same",
        after: 'd = {1: "one"}\ninvert(d)\nprint(d)',
        exact: true,
        expect: ["{1: 'one'}"],
      },
    ],
    solution: `def invert(dictionary):
    result = {}
    for key, value in dictionary.items():
        result[value] = key
    return result`,
  },
]

export default tasks
