// Number Chain, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo2LCJ0IjoxMSwiZyI6IjViNTIzODgyNTMxOTE0YTE2MzY1N2E4MTgzODFiODg2NjEzOSJ9fQ',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 2
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[54,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 4
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[55,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[57,2]] },
    // 7
    { hint: "No simple step is left. Here is one line.",
      set: [[0,1]] },
    // 8
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[30,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 11
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[2,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 13
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[33,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 15
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[34,2]] },
    // 16
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[35,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 18
    { hint: "No simple step is left. Here is one line.",
      set: [[11,1]] },
    // 19
    { hint: "No simple step is left. Here is one line.",
      set: [[27,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 23
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[41,2]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 25
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[40,2]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 27
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[38,2]] },
    // 28
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[39,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 30
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[47,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 32
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[46,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 35
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[45,2]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 37
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[36,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 39
    { hint: "This cell already has two lines.",
      set: [[10,2],[43,2]] },
    // 40
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[42,2]] },
    // 41
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 42
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[48,2]] },
    // 43
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[20,2]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 45
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[49,2]] },
    // 46
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[21,2]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 49
    { hint: "This cell already has two lines.",
      set: [[22,2]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 51
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[51,2]] },
    // 52
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[23,2]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 54
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[52,2]] },
    // 55
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[53,2]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 57
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[58,2]] },
    // 58
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[59,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
