// Practice tasks for Part 3. See tasks/README.md for the format.
const tasks = [
  {
    id: "p3-countdown",
    title: "Countdown",
    difficulty: "easy",
    description: `
Write a program which asks for a starting number and counts down from it to 1 using a \`while\` loop with a condition. Finally it prints \`Liftoff!\``,
    examples: [
      `Start from: **3**
3
2
1
Liftoff!`,
    ],
    starter: ``,
    tests: [
      { input: ["3"], exact: true, expect: ["3", "2", "1", "Liftoff!"] },
      { input: ["1"], exact: true, expect: ["1", "Liftoff!"] },
      {
        input: ["5"],
        exact: true,
        expect: ["5", "4", "3", "2", "1", "Liftoff!"],
      },
    ],
    requires: [
      { pattern: "\\bwhile\\b", message: "Use a while loop in this task." },
    ],
    solution: `number = int(input("Start from: "))
while number > 0:
    print(number)
    number -= 1
print("Liftoff!")`,
  },
  {
    id: "p3-word-frame",
    title: "Framed word",
    difficulty: "easy",
    description: `
Write a program which asks for a word and prints it inside a frame of asterisks. There is one space between the word and the frame on both sides.`,
    examples: [
      `Word: **python**
**********
* python *
**********`,
    ],
    starter: ``,
    tests: [
      {
        input: ["python"],
        exact: true,
        expect: ["**********", "* python *", "**********"],
      },
      { input: ["hi"], exact: true, expect: ["******", "* hi *", "******"] },
    ],
    hint: 'The frame is `len(word) + 4` characters wide. A string can be repeated with `*`, e.g. `"*" * 5`.',
    solution: `word = input("Word: ")
print("*" * (len(word) + 4))
print("* " + word + " *")
print("*" * (len(word) + 4))`,
  },
  {
    id: "p3-reverse",
    title: "Backwards",
    difficulty: "medium",
    description: `
Write a program which asks for a string and prints its characters one per line, starting from the last character. Use a loop and indexing.`,
    examples: [
      `Text: **abc**
c
b
a`,
    ],
    starter: ``,
    tests: [
      { input: ["abc"], exact: true, expect: ["c", "b", "a"] },
      { input: ["Hello"], exact: true, expect: ["o", "l", "l", "e", "H"] },
    ],
    hint: "The index of the last character is `len(text) - 1`.",
    solution: `text = input("Text: ")
index = len(text) - 1
while index >= 0:
    print(text[index])
    index -= 1`,
  },
  {
    id: "p3-grid",
    title: "Multiplication grid",
    difficulty: "medium",
    description: `
Write a program which asks for a number \`n\` and prints an \`n\` × \`n\` multiplication grid. The numbers on each row are separated by one space.`,
    examples: [
      `Size: **3**
1 2 3
2 4 6
3 6 9`,
    ],
    starter: ``,
    tests: [
      { input: ["3"], exact: true, expect: ["1 2 3", "2 4 6", "3 6 9"] },
      { input: ["1"], exact: true, expect: ["1"] },
      {
        input: ["4"],
        exact: true,
        expect: ["1 2 3 4", "2 4 6 8", "3 6 9 12", "4 8 12 16"],
      },
    ],
    hint: "Use one loop inside another. Build each row as a string and print it when the inner loop is done.",
    solution: `n = int(input("Size: "))
row = 1
while row <= n:
    line = ""
    col = 1
    while col <= n:
        line += str(row * col) + " "
        col += 1
    print(line.strip())
    row += 1`,
  },
  {
    id: "p3-greet-function",
    title: "A function that greets",
    difficulty: "easy",
    description: `
Write a function named \`greet(name)\` which prints a greeting for the given name. For example, the call \`greet("Emma")\` prints:

\`Hello Emma, nice to see you!\`

You don't need to call the function yourself; the checks will call it.`,
    starter: `def greet(name):
    # write your code here
    pass

# You can test your function here:
greet("Emma")
`,
    tests: [
      { after: 'greet("Emma")', expect: ["Hello Emma, nice to see you!"] },
      {
        after: 'greet("Ali")\ngreet("Sofia")',
        expect: [
          "Hello Ali, nice to see you!",
          "Hello Sofia, nice to see you!",
        ],
      },
    ],
    requires: [
      {
        pattern: "def\\s+greet\\s*\\(",
        message: "Define a function named greet.",
      },
    ],
    solution: `def greet(name):
    print(f"Hello {name}, nice to see you!")`,
  },
  {
    id: "p3-square-function",
    title: "Character square",
    difficulty: "medium",
    description: `
Write a function \`square(size, character)\` which prints a square of the given size made of the given character.`,
    examples: [
      `>>> square(3, "#")
###
###
###`,
    ],
    starter: `def square(size, character):
    pass
`,
    tests: [
      { after: 'square(3, "#")', exact: true, expect: ["###", "###", "###"] },
      { after: 'square(1, "x")', exact: true, expect: ["x"] },
      {
        after: 'square(4, "*")',
        exact: true,
        expect: ["****", "****", "****", "****"],
      },
    ],
    hint: 'Only the function call in the check should print anything, so test your function inside an `if __name__ == "__main__":` block, or remove your own test calls.',
    solution: `def square(size, character):
    i = 0
    while i < size:
        print(character * size)
        i += 1`,
  },
  {
    id: "p3-vowels",
    title: "Vowel counter",
    difficulty: "challenge",
    description: `
Write a function \`count_vowels(text)\` which prints how many vowels (a, e, i, o, u, y) the text contains. Both lowercase and uppercase letters count.`,
    examples: [
      `>>> count_vowels("Programming is fun")
Vowels: 5`,
    ],
    starter: `def count_vowels(text):
    pass
`,
    tests: [
      { after: 'count_vowels("Programming is fun")', expect: ["Vowels: 5"] },
      { after: 'count_vowels("xyz")', expect: ["Vowels: 1"] },
      { after: 'count_vowels("AEIOU")', expect: ["Vowels: 5"] },
      { after: 'count_vowels("")', expect: ["Vowels: 0"] },
    ],
    hint: 'Go through the text one character at a time. The `in` operator tells whether a character is in a string, e.g. `char in "aeiouy"`.',
    solution: `def count_vowels(text):
    count = 0
    index = 0
    while index < len(text):
        if text[index].lower() in "aeiouy":
            count += 1
        index += 1
    print(f"Vowels: {count}")`,
  },
]

export default tasks
