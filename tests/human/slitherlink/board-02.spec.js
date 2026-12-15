// Slitherlink, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjYsImMiOjYsImciOiIuMi4zLjAuMC4uMy4uLi4uMi4uMy4uMS4uLjMuMC4xLjEuLi4iLCJzIjoiMTEwMTAwMDAxMDEwMDAwMDEwMDEwMDAwMDAwMTAwMTAxMDAwMDAwMDAwMTAxMTEwMDEwMDAwMTAxMDAwMTAwMTExMDEwMDExMTEwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[5,2],[11,2],[47,2],[48,2]] },
    // 2
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[7,2],[13,2],[50,2],[51,2]] },
    // 3
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[28,2],[34,2],[74,2],[75,2]] },
    // 4
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[4,2]] },
    // 5
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[55,2]] },
    // 6
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[0,1]] },
    // 7
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[42,1]] },
    // 8
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[1,1]] },
    // 9
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[43,2]] },
    // 10
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[44,1]] },
    // 11
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[2,2]] },
    // 12
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[6,2]] },
    // 13
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[49,1]] },
    // 14
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[8,1]] },
    // 15
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[3,1]] },
    // 16
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[45,1]] },
    // 17
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[46,1]] },
    // 18
    { hint: "This 3 already has 3 lines. The other sides get crosses.",
      set: [[9,2]] },
    // 19
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[52,2]] },
    // 20
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[10,1]] },
    // 21
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[53,2]] },
    // 22
    { hint: "This 3 needs a line on every side that is still open.",
      set: [[16,1],[54,1]] },
    // 23
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[17,2],[61,2]] },
    // 24
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[62,2]] },
    // 25
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[19,1]] },
    // 26
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[27,1]] },
    // 27
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[67,1]] },
    // 28
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[22,2],[68,2]] },
    // 29
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[60,1]] },
    // 30
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[15,2]] },
    // 31
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[21,2]] },
    // 32
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[23,2]] },
    // 33
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[69,2]] },
    // 34
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[29,2]] },
    // 35
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[76,2]] },
    // 36
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[30,1]] },
    // 37
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[36,2],[77,2],[78,2]] },
    // 38
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[70,1]] },
    // 39
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[37,2]] },
    // 40
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[32,1]] },
    // 41
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[38,2],[79,2],[80,2]] },
    // 42
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[39,2]] },
    // 43
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[56,1]] },
    // 44
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[12,2]] },
    // 45
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[57,2]] },
    // 46
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[63,1]] },
    // 47
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[18,2]] },
    // 48
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[64,1]] },
    // 49
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[24,2]] },
    // 50
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[65,1]] },
    // 51
    { hint: "This 3 already has 3 lines. The other sides get crosses.",
      set: [[25,2]] },
    // 52
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[20,2],[58,2]] },
    // 53
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[14,2]] },
    // 54
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[59,2]] },
    // 55
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[66,2]] },
    // 56
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[71,1]] },
    // 57
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[31,2]] },
    // 58
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[72,1]] },
    // 59
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[26,2]] },
    // 60
    { hint: "This 3 needs a line on every side that is still open.",
      set: [[73,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
