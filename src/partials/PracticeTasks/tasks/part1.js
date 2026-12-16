// Practice tasks for Part 1. See tasks/README.md for the format.
const tasks = [
  {
    id: "p1-hello-python",
    title: "Hello, Python!",
    difficulty: "easy",
    description: `
Write a program which prints out exactly the following three lines:`,
    examples: [
      `Hello, Python!
I am learning to program.
This is fun!`,
    ],
    starter: `# Write your code here
`,
    tests: [
      {
        name: "prints the three lines",
        exact: true,
        expect: ["Hello, Python!", "I am learning to program.", "This is fun!"],
      },
    ],
    hint: "Use three separate `print` commands. The text must match exactly, including capital letters and punctuation.",
    solution: `print("Hello, Python!")
print("I am learning to program.")
print("This is fun!")`,
  },
  {
    id: "p1-greeting-card",
    title: "Greeting card",
    difficulty: "easy",
    description: `
Write a program which asks for the user's name and home town, and then prints a greeting as in the example below.

Your program can use any text in the questions, but the greeting must be exactly in the format shown.`,
    examples: [
      `What is your name? **Anna**
Where do you live? **Espoo**
Hello Anna from Espoo!`,
    ],
    starter: `name = input("What is your name? ")
# continue here
`,
    tests: [
      { input: ["Anna", "Espoo"], expect: ["Hello Anna from Espoo!"] },
      { input: ["Mikko", "Vantaa"], expect: ["Hello Mikko from Vantaa!"] },
    ],
    hint: 'You can combine strings with `+`, e.g. `"Hello " + name`. Don\'t forget the space characters and the exclamation mark.',
    solution: `name = input("What is your name? ")
town = input("Where do you live? ")
print("Hello " + name + " from " + town + "!")`,
  },
  {
    id: "p1-seconds",
    title: "Seconds in days",
    difficulty: "medium",
    description: `
Write a program which asks the user for a number of days, and then prints out how many seconds there are in that many days.`,
    examples: [
      `How many days? **2**
Seconds in 2 days: 172800`,
    ],
    starter: `days = int(input("How many days? "))
`,
    tests: [
      { input: ["2"], expect: ["Seconds in 2 days: 172800"] },
      { input: ["1"], expect: ["Seconds in 1 days: 86400"] },
      { input: ["7"], expect: ["Seconds in 7 days: 604800"] },
    ],
    hint: 'A day has 24 hours, an hour has 60 minutes and a minute has 60 seconds. An f-string such as `f"Seconds in {days} days: {seconds}"` makes printing easy.',
    solution: `days = int(input("How many days? "))
seconds = days * 24 * 60 * 60
print(f"Seconds in {days} days: {seconds}")`,
  },
  {
    id: "p1-calculator",
    title: "Two-number calculator",
    difficulty: "medium",
    description: `
Write a program which asks for two integer numbers and prints their sum, difference and product, as in the example.`,
    examples: [
      `First number: **7**
Second number: **3**
7 + 3 = 10
7 - 3 = 4
7 * 3 = 21`,
    ],
    starter: ``,
    tests: [
      {
        input: ["7", "3"],
        expect: ["7 + 3 = 10", "7 - 3 = 4", "7 * 3 = 21"],
      },
      {
        input: ["-2", "5"],
        expect: ["-2 + 5 = 3", "-2 - 5 = -7", "-2 * 5 = -10"],
      },
    ],
    hint: "Remember to convert the input into integers with `int(...)` before calculating.",
    solution: `a = int(input("First number: "))
b = int(input("Second number: "))
print(f"{a} + {b} = {a + b}")
print(f"{a} - {b} = {a - b}")
print(f"{a} * {b} = {a * b}")`,
  },
  {
    id: "p1-hot-day",
    title: "Weather advice",
    difficulty: "medium",
    description: `
Write a program which asks for today's temperature in degrees Celsius. If the temperature is above 25 degrees, the program prints \`Remember to drink water!\`. If the temperature is below 0 degrees, the program prints \`Wear a warm coat!\`.

In every case the program finally prints \`Have a nice day!\``,
    examples: [
      `Temperature: **28**
Remember to drink water!
Have a nice day!`,
      `Temperature: **12**
Have a nice day!`,
    ],
    starter: ``,
    tests: [
      {
        input: ["28"],
        exact: true,
        expect: ["Remember to drink water!", "Have a nice day!"],
      },
      { input: ["12"], exact: true, expect: ["Have a nice day!"] },
      {
        input: ["-5"],
        exact: true,
        expect: ["Wear a warm coat!", "Have a nice day!"],
      },
      {
        input: ["25"],
        exact: true,
        expect: ["Have a nice day!"],
        name: "exactly 25 is not above 25",
      },
    ],
    hint: "Use two separate `if` statements. The last `print` should not be indented, so that it is always executed.",
    solution: `temperature = int(input("Temperature: "))
if temperature > 25:
    print("Remember to drink water!")
if temperature < 0:
    print("Wear a warm coat!")
print("Have a nice day!")`,
  },
  {
    id: "p1-shopping",
    title: "Shopping discount",
    difficulty: "challenge",
    description: `
A shop gives a 10 euro discount when the total price of a purchase is at least 100 euros.

Write a program which asks for the price of a product (an integer) and the number of items bought. It then prints the total price. If the discount applies, the program first prints \`You get a 10 euro discount!\``,
    examples: [
      `Price: **30**
Items: **4**
You get a 10 euro discount!
Total: 110 euros`,
      `Price: **15**
Items: **2**
Total: 30 euros`,
    ],
    starter: ``,
    tests: [
      {
        input: ["30", "4"],
        exact: true,
        expect: ["You get a 10 euro discount!", "Total: 110 euros"],
      },
      { input: ["15", "2"], exact: true, expect: ["Total: 30 euros"] },
      {
        input: ["50", "2"],
        exact: true,
        expect: ["You get a 10 euro discount!", "Total: 90 euros"],
        name: "exactly 100 gets the discount",
      },
    ],
    hint: "Calculate the total first. Then use an `if` statement to subtract 10 when the total is at least (`>=`) 100.",
    solution: `price = int(input("Price: "))
items = int(input("Items: "))
total = price * items
if total >= 100:
    print("You get a 10 euro discount!")
    total = total - 10
print(f"Total: {total} euros")`,
  },
]

export default tasks
