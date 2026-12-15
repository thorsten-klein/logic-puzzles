// Slitherlink, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjUsImMiOjUsImciOiIxLi4zLi4uMS4xLi4uMjIuLjEuLjEuMTIuIiwicyI6IjAwMDEwMTAwMDAwMTAwMDEwMTAxMDAwMDEwMTExMDAwMDExMDExMDExMDEwMTExMDAxMDAwMTAxMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[3,1]] },
    // 2
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[5,1]] },
    // 3
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[0,2],[30,2],[31,2]] },
    // 4
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[1,2]] },
    // 5
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[36,1]] },
    // 6
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[11,1]] },
    // 7
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[15,1]] },
    // 8
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[17,1]] },
    // 9
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[22,2],[50,2],[51,2]] },
    // 10
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[19,1]] },
    // 11
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[24,1]] },
    // 12
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[26,1]] },
    // 13
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[27,1]] },
    // 14
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[56,2],[57,2]] },
    // 15
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[21,2]] },
    // 16
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[23,2]] },
    // 17
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[28,1],[58,1]] },
    // 18
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[52,2]] },
    // 19
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[29,2]] },
    // 20
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[59,2]] },
    // 21
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[53,1]] },
    // 22
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[47,2]] },
    // 23
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[33,1]] },
    // 24
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[2,2]] },
    // 25
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[32,2]] },
    // 26
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[34,1]] },
    // 27
    { hint: "This 3 already has 3 lines. The other sides get crosses.",
      set: [[8,2]] },
    // 28
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[4,2]] },
    // 29
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[35,2]] },
    // 30
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[37,1]] },
    // 31
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[6,2]] },
    // 32
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[10,2],[43,2]] },
    // 33
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[42,1]] },
    // 34
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[48,2]] },
    // 35
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[39,1]] },
    // 36
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[7,2],[12,2],[38,2]] },
    // 37
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[44,1]] },
    // 38
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[16,2]] },
    // 39
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[49,1]] },
    // 40
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[40,1]] },
    // 41
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[9,2],[14,2],[41,2]] },
    // 42
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[46,1]] },
    // 43
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[13,2]] },
    // 44
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[45,1]] },
    // 45
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[18,2]] },
    // 46
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[55,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
