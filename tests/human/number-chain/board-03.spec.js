// Number Chain, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo2LCJ0IjoxMywiZyI6IjYxOWNhYTNkYjg3NzEyMTliODg1YzlhYTMyNzZjNGFjYTI4NSJ9fQ',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 2
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[35,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 4
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[41,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 7
    { hint: "No simple step is left. Here is one line.",
      set: [[5,1]] },
    // 8
    { hint: "No simple step is left. Here is one line.",
      set: [[8,1]] },
    // 9
    { hint: "No simple step is left. Here is one line.",
      set: [[11,1]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 11
    { hint: "No simple step is left. Here is one line.",
      set: [[12,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[38,2],[44,2]] },
    // 13
    { hint: "No simple step is left. Here is one line.",
      set: [[24,1]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 15
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[47,2]] },
    // 16
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[53,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 18
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[29,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[30,1]] },
    // 21
    { hint: "This cell already has two lines.",
      set: [[36,2]] },
    // 22
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[42,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 24
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[31,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 26
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[32,2]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 28
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[33,2]] },
    // 29
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[34,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 33
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[7,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 35
    { hint: "This cell already has two lines.",
      set: [[43,2]] },
    // 36
    { hint: "This cell already has two lines.",
      set: [[13,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 39
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[48,2]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 41
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[49,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 43
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[50,2]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 45
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[51,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
