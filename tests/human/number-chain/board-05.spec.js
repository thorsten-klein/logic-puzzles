// Number Chain, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('number-chain', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVtYmVyLWNoYWluIiwiZCI6eyJuIjo3LCJ0IjoxMywiZyI6IjhiNjEyNTVjYjQ0NTQ4NTFiZDNkNmM1YTUyYzE3OTQ5NzM2YzhhMzFjYWE5M2I0MjkifX0',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 2
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[48,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[43,2]] },
    // 5
    { hint: "No simple step is left. Here is one line.",
      set: [[0,1]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[42,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 8
    { hint: "No simple step is left. Here is one line.",
      set: [[2,1]] },
    // 9
    { hint: "This cell already has two lines.",
      set: [[44,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 11
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[51,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 13
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[49,2]] },
    // 14
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[50,2]] },
    // 15
    { hint: "No simple step is left. Here is one line.",
      set: [[21,1]] },
    // 16
    { hint: "No simple step is left. Here is one line.",
      set: [[28,1]] },
    // 17
    { hint: "No simple step is left. Here is one line.",
      set: [[35,1]] },
    // 18
    { hint: "No simple step is left. Here is one line.",
      set: [[45,1]] },
    // 19
    { hint: "This cell already has two lines.",
      set: [[3,2]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 21
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[46,2]] },
    // 22
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[47,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 24
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[55,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 26
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[54,2]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 28
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[56,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 30
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[57,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 32
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[58,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 34
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[62,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 36
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[61,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 38
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[63,2]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 40
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[64,2]] },
    // 41
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 42
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[69,2]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 44
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[70,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 46
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[71,2]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 48
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[76,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 50
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[41,2]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 53
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[53,2]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 56
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[60,2]] },
    // 57
    { hint: "This cell already has two lines.",
      set: [[20,2],[66,2]] },
    // 58
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[65,2]] },
    // 59
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 61
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[68,2]] },
    // 62
    { hint: "This cell already has two lines.",
      set: [[27,2],[74,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
