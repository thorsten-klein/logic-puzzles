// Wataridori, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NiwiZyI6IjAwMDAwNDA0MDQwNjAwMDQwNDA0MDQwMTAwMDAwMDAzMDMwMTAwMDAwMjAyMDMwMTAwMDAwMjAyMDUwNTAwMDAwNTA1MDUwNSIsIm8iOiIuLi4uLi4uLi4uLi4uLi4uNC4zMDAuLi4wLi4uLi4uMDEuMC4ifX0',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 3
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 4
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[56,2]] },
    // 5
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 6
    { hint: "This cell already has two lines.",
      set: [[57,2]] },
    // 7
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[29,2],[58,2]] },
    // 8
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[59,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[42,1]] },
    // 10
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[48,2]] },
    // 11
    { hint: "No simple step is left. Here is one line.",
      set: [[10,1]] },
    // 12
    { hint: "This cell already has two lines.",
      set: [[36,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[43,2]] },
    // 14
    { hint: "No simple step is left. Here is one line.",
      set: [[11,1]] },
    // 15
    { hint: "This cell already has two lines.",
      set: [[37,2]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[44,2]] },
    // 17
    { hint: "No simple step is left. Here is one line.",
      set: [[12,1]] },
    // 18
    { hint: "This cell already has two lines.",
      set: [[38,2]] },
    // 19
    { hint: "A line here would join two different numbers.",
      set: [[13,2]] },
    // 20
    { hint: "No simple step is left. Here is one line.",
      set: [[17,1]] },
    // 21
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[16,2],[50,2]] },
    // 22
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[49,1]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 24
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[54,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 26
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[55,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 29
    { hint: "No simple step is left. Here is one line.",
      set: [[23,1]] },
    // 30
    { hint: "This cell already has two lines.",
      set: [[51,2]] },
    // 31
    { hint: "No simple step is left. Here is one line.",
      set: [[45,1]] },
    // 32
    { hint: "This cell already has two lines.",
      set: [[39,2]] },
    // 33
    { hint: "This cell already has two lines.",
      set: [[18,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 35
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[30,2]] },
    // 36
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[5,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 38
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[31,2]] },
    // 39
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[6,2]] },
    // 40
    { hint: "No simple step is left. Here is one line.",
      set: [[46,1]] },
    // 41
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[14,2],[40,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 43
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[32,2]] },
    // 44
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[7,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 46
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[33,2]] },
    // 47
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[8,2]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 49
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[34,2]] },
    // 50
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[35,2]] },
    // 51
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[9,2]] },
    // 52
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[41,2]] },
    // 53
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[47,2]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 55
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
