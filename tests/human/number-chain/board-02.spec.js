// Number Chain, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo1LCJ0IjoxMSwiZyI6IjNiMTU4MjE5MTgxNTI2N2E1ODk2NjRiNzkifX0',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 2
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[24,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 4
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[23,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 6
    { hint: "No simple step is left. Here is one line.",
      set: [[13,1]] },
    // 7
    { hint: "No simple step is left. Here is one line.",
      set: [[16,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 9
    { hint: "No simple step is left. Here is one line.",
      set: [[18,1]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 11
    { hint: "No simple step is left. Here is one line.",
      set: [[19,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[38,2]] },
    // 13
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[39,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 15
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[33,2]] },
    // 16
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[34,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 18
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[29,2]] },
    // 19
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[11,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 21
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[28,2]] },
    // 22
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[10,2]] },
    // 23
    { hint: "No simple step is left. Here is one line.",
      set: [[20,1]] },
    // 24
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[0,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 26
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[21,2]] },
    // 27
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[22,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 29
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[27,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 32
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[26,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 35
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[9,2]] },
    // 36
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[32,2]] },
    // 37
    { hint: "This cell already has two lines.",
      set: [[12,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
