// Practice tasks for Part 2. See tasks/README.md for the format.
const tasks = [
  {
    id: "p2-odd-or-even",
    title: "Odd or even",
    difficulty: "easy",
    description: `
Write a program which asks the user for an integer and tells whether the number is odd or even.`,
    examples: [
      `Number: **7**
7 is odd`,
      `Number: **10**
10 is even`,
    ],
    starter: ``,
    tests: [
      { input: ["7"], exact: true, expect: ["7 is odd"] },
      { input: ["10"], exact: true, expect: ["10 is even"] },
      { input: ["0"], exact: true, expect: ["0 is even"] },
      { input: ["-3"], exact: true, expect: ["-3 is odd"] },
    ],
    hint: "The remainder operator `%` helps: `number % 2` is 0 for even numbers.",
    solution: `number = int(input("Number: "))
if number % 2 == 0:
    print(f"{number} is even")
else:
    print(f"{number} is odd")`,
  },
  {
    id: "p2-grade",
    title: "Grade calculator",
    difficulty: "medium",
    description: `
Write a program which asks for exam points (0–100) and prints the grade according to the table below. If the points are outside the range 0–100, the program prints \`Invalid points\`.

- 0–49: \`fail\`
- 50–59: \`1\`
- 60–69: \`2\`
- 70–79: \`3\`
- 80–89: \`4\`
- 90–100: \`5\``,
    examples: [
      `Points: **73**
Grade: 3`,
      `Points: **120**
Invalid points`,
    ],
    starter: ``,
    tests: [
      { input: ["73"], exact: true, expect: ["Grade: 3"] },
      { input: ["49"], exact: true, expect: ["Grade: fail"] },
      { input: ["50"], exact: true, expect: ["Grade: 1"] },
      { input: ["90"], exact: true, expect: ["Grade: 5"] },
      { input: ["100"], exact: true, expect: ["Grade: 5"] },
      { input: ["120"], exact: true, expect: ["Invalid points"] },
      { input: ["-1"], exact: true, expect: ["Invalid points"] },
    ],
    hint: "Check for invalid points first, then go through the grades from the lowest to the highest with `elif`.",
    solution: `points = int(input("Points: "))
if points < 0 or points > 100:
    print("Invalid points")
elif points < 50:
    print("Grade: fail")
elif points < 60:
    print("Grade: 1")
elif points < 70:
    print("Grade: 2")
elif points < 80:
    print("Grade: 3")
elif points < 90:
    print("Grade: 4")
else:
    print("Grade: 5")`,
  },
  {
    id: "p2-leap-year",
    title: "Leap year",
    difficulty: "medium",
    description: `
A year is a leap year if it is divisible by 4. However, a year divisible by 100 is a leap year only if it is also divisible by 400.

Write a program which asks for a year and tells whether it is a leap year.`,
    examples: [
      `Year: **2024**
2024 is a leap year`,
      `Year: **1900**
1900 is not a leap year`,
    ],
    starter: ``,
    tests: [
      { input: ["2024"], exact: true, expect: ["2024 is a leap year"] },
      { input: ["2023"], exact: true, expect: ["2023 is not a leap year"] },
      { input: ["1900"], exact: true, expect: ["1900 is not a leap year"] },
      { input: ["2000"], exact: true, expect: ["2000 is a leap year"] },
    ],
    hint: "Try writing the rule as one condition using `and`, `or` and `%`.",
    solution: `year = int(input("Year: "))
if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:
    print(f"{year} is a leap year")
else:
    print(f"{year} is not a leap year")`,
  },
  {
    id: "p2-pin",
    title: "PIN code",
    difficulty: "medium",
    description: `
Write a program which keeps asking for a PIN code until the user types \`4321\`. After each wrong attempt the program prints \`Wrong PIN\`. When the PIN is correct, the program prints how many attempts were needed.`,
    examples: [
      `PIN: **1234**
Wrong PIN
PIN: **0000**
Wrong PIN
PIN: **4321**
Correct! You needed 3 attempts.`,
    ],
    starter: `attempts = 0
while True:
    pin = input("PIN: ")
`,
    tests: [
      {
        input: ["1234", "0000", "4321"],
        exact: true,
        expect: ["Wrong PIN", "Wrong PIN", "Correct! You needed 3 attempts."],
      },
      {
        input: ["4321"],
        exact: true,
        expect: ["Correct! You needed 1 attempts."],
      },
    ],
    hint: "Increase the `attempts` counter every time the loop asks for a PIN. Use `break` to leave the loop when the PIN is correct.",
    solution: `attempts = 0
while True:
    pin = input("PIN: ")
    attempts += 1
    if pin == "4321":
        break
    print("Wrong PIN")
print(f"Correct! You needed {attempts} attempts.")`,
  },
  {
    id: "p2-sum-until-zero",
    title: "Sum until zero",
    difficulty: "medium",
    description: `
Write a program which asks the user for integers until the user types \`0\`. Then the program prints the sum and the number of the numbers given (not counting the zero).`,
    examples: [
      `Number: **5**
Number: **12**
Number: **-2**
Number: **0**
Numbers given: 3
Sum: 15`,
    ],
    starter: ``,
    tests: [
      {
        input: ["5", "12", "-2", "0"],
        exact: true,
        expect: ["Numbers given: 3", "Sum: 15"],
      },
      { input: ["0"], exact: true, expect: ["Numbers given: 0", "Sum: 0"] },
      {
        input: ["100", "0"],
        exact: true,
        expect: ["Numbers given: 1", "Sum: 100"],
      },
    ],
    hint: "You need two helper variables, one for the count and one for the sum. Set both to 0 before the loop.",
    solution: `count = 0
total = 0
while True:
    number = int(input("Number: "))
    if number == 0:
        break
    count += 1
    total += number
print(f"Numbers given: {count}")
print(f"Sum: {total}")`,
  },
  {
    id: "p2-largest",
    title: "The largest number",
    difficulty: "challenge",
    description: `
Write a program which asks for positive integers until the user types \`0\`. Then it prints the largest number given. If no numbers were given before the zero, the program prints \`No numbers\`.`,
    examples: [
      `Number: **4**
Number: **19**
Number: **7**
Number: **0**
Largest: 19`,
    ],
    starter: ``,
    tests: [
      { input: ["4", "19", "7", "0"], exact: true, expect: ["Largest: 19"] },
      { input: ["0"], exact: true, expect: ["No numbers"] },
      { input: ["3", "3", "1", "0"], exact: true, expect: ["Largest: 3"] },
      { input: ["1", "2", "3", "0"], exact: true, expect: ["Largest: 3"] },
    ],
    hint: "Keep the largest number seen so far in a variable. Starting it at 0 works because all the numbers are positive; then 0 also tells you that no numbers were given.",
    solution: `largest = 0
while True:
    number = int(input("Number: "))
    if number == 0:
        break
    if number > largest:
        largest = number
if largest == 0:
    print("No numbers")
else:
    print(f"Largest: {largest}")`,
  },
]

export default tasks
