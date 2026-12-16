// Practice tasks for Part 4. See tasks/README.md for the format.
const tasks = [
  {
    id: "p4-mean",
    title: "Mean of three",
    difficulty: "easy",
    description: `
Write a function \`mean(a, b, c)\` which **returns** the mean (average) of its three arguments.`,
    examples: [
      `>>> print(mean(1, 2, 3))
2.0
>>> print(mean(5, 10, 0))
5.0`,
    ],
    starter: `def mean(a, b, c):
    pass

if __name__ == "__main__":
    print(mean(1, 2, 3))
`,
    tests: [
      { after: "print(mean(1, 2, 3))", exact: true, expect: ["2.0"] },
      { after: "print(mean(5, 10, 0))", exact: true, expect: ["5.0"] },
      { after: "print(mean(3, 6, 9))", exact: true, expect: ["6.0"] },
    ],
    hint: "The function should use `return`, not `print`.",
    solution: `def mean(a, b, c):
    return (a + b + c) / 3`,
  },
  {
    id: "p4-list-stats",
    title: "List statistics",
    difficulty: "medium",
    description: `
Write a program which asks the user for integers until they type \`0\`. The numbers are stored in a list. Finally the program prints the list, the list in ascending order, and the sum of the numbers.`,
    examples: [
      `Number: **5**
Number: **2**
Number: **9**
Number: **0**
Numbers: [5, 2, 9]
Sorted: [2, 5, 9]
Sum: 16`,
    ],
    starter: `numbers = []
`,
    tests: [
      {
        input: ["5", "2", "9", "0"],
        exact: true,
        expect: ["Numbers: [5, 2, 9]", "Sorted: [2, 5, 9]", "Sum: 16"],
      },
      {
        input: ["0"],
        exact: true,
        expect: ["Numbers: []", "Sorted: []", "Sum: 0"],
      },
    ],
    hint: "Use `append` to add items to the list, `sorted(numbers)` to get a sorted copy and `sum(numbers)` for the sum.",
    solution: `numbers = []
while True:
    number = int(input("Number: "))
    if number == 0:
        break
    numbers.append(number)
print(f"Numbers: {numbers}")
print(f"Sorted: {sorted(numbers)}")
print(f"Sum: {sum(numbers)}")`,
  },
  {
    id: "p4-sum-of-evens",
    title: "Sum of even numbers",
    difficulty: "easy",
    description: `
Write a function \`sum_of_evens(numbers)\` which takes a list of integers and returns the sum of the even numbers in it. Use a \`for\` loop.`,
    examples: [
      `>>> print(sum_of_evens([1, 2, 3, 4, 10]))
16`,
    ],
    starter: `def sum_of_evens(numbers):
    pass
`,
    tests: [
      {
        after: "print(sum_of_evens([1, 2, 3, 4, 10]))",
        exact: true,
        expect: ["16"],
      },
      { after: "print(sum_of_evens([1, 3, 5]))", exact: true, expect: ["0"] },
      { after: "print(sum_of_evens([]))", exact: true, expect: ["0"] },
      { after: "print(sum_of_evens([-2, 8]))", exact: true, expect: ["6"] },
    ],
    requires: [
      { pattern: "\\bfor\\b", message: "Use a for loop in this task." },
    ],
    solution: `def sum_of_evens(numbers):
    total = 0
    for number in numbers:
        if number % 2 == 0:
            total += number
    return total`,
  },
  {
    id: "p4-receipt",
    title: "Receipt",
    difficulty: "medium",
    description: `
Write a function \`print_receipt(items)\` which takes a list of \`[name, price]\` pairs and prints a receipt. Each product name is printed left-aligned in a column of 12 characters and the price right-aligned in a column of 8 characters with two decimals. Finally the total is printed in the same format.`,
    examples: [
      `>>> print_receipt([["Coffee", 3.5], ["Sandwich", 6.9]])
Coffee          3.50
Sandwich        6.90
TOTAL          10.40`,
    ],
    starter: `def print_receipt(items):
    pass
`,
    tests: [
      {
        after: 'print_receipt([["Coffee", 3.5], ["Sandwich", 6.9]])',
        exact: true,
        expect: [
          "Coffee          3.50",
          "Sandwich        6.90",
          "TOTAL          10.40",
        ],
      },
      {
        after: 'print_receipt([["Tea", 2]])',
        exact: true,
        expect: ["Tea             2.00", "TOTAL           2.00"],
      },
    ],
    hint: 'f-strings can align values: `f"{name:<12}{price:>8.2f}"`.',
    solution: `def print_receipt(items):
    total = 0
    for name, price in items:
        print(f"{name:<12}{price:>8.2f}")
        total += price
    print(f"{'TOTAL':<12}{total:>8.2f}")`,
  },
  {
    id: "p4-palindrome",
    title: "Palindromes",
    difficulty: "medium",
    description: `
A palindrome is a word which reads the same backwards and forwards, such as _level_ or _kayak_.

Write a function \`is_palindrome(word)\` which returns \`True\` if the word is a palindrome and \`False\` otherwise. Upper and lower case letters are treated as equal.`,
    examples: [
      `>>> print(is_palindrome("Level"))
True
>>> print(is_palindrome("python"))
False`,
    ],
    starter: `def is_palindrome(word):
    pass
`,
    tests: [
      { after: 'print(is_palindrome("Level"))', exact: true, expect: ["True"] },
      { after: 'print(is_palindrome("kayak"))', exact: true, expect: ["True"] },
      {
        after: 'print(is_palindrome("python"))',
        exact: true,
        expect: ["False"],
      },
      { after: 'print(is_palindrome("a"))', exact: true, expect: ["True"] },
    ],
    hint: "The slice `word[::-1]` gives the word reversed, and `word.lower()` converts it to lowercase.",
    solution: `def is_palindrome(word):
    word = word.lower()
    return word == word[::-1]`,
  },
  {
    id: "p4-long-words",
    title: "Long words",
    difficulty: "challenge",
    description: `
Write a function \`long_words(sentence, length)\` which returns a list of the words in the sentence that are longer than the given length. The words keep their original order. You can assume words are separated by single spaces and there is no punctuation.`,
    examples: [
      `>>> print(long_words("the quick brown fox jumps", 3))
['quick', 'brown', 'jumps']`,
    ],
    starter: `def long_words(sentence, length):
    pass
`,
    tests: [
      {
        after: 'print(long_words("the quick brown fox jumps", 3))',
        exact: true,
        expect: ["['quick', 'brown', 'jumps']"],
      },
      {
        after: 'print(long_words("a bb ccc", 5))',
        exact: true,
        expect: ["[]"],
      },
      {
        after: 'print(long_words("programming is fun", 1))',
        exact: true,
        expect: ["['programming', 'is', 'fun']"],
      },
    ],
    hint: "`sentence.split()` gives a list of the words.",
    solution: `def long_words(sentence, length):
    result = []
    for word in sentence.split():
        if len(word) > length:
            result.append(word)
    return result`,
  },
]

export default tasks
