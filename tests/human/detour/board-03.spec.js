// Detour, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('detour', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZGV0b3VyIiwiZCI6eyJuIjo2LCJnIjoiMDAwMDAwMDAwMjAyMDAwMDAwMDAwMjAyMDAwMDA1MDUwNTAyMDQwNDAzMDUwNTA2MDEwNDAzMDUwNTA2MDMwMzAzMDUwNjA2IiwiYyI6IjMsLTEsMiwxLDIsLTEsMSJ9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2],[57,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 27
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[42,1],[48,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 34
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 40
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[40,1]] },
    // 41
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[37,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 44
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[38,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 47
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 50
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[13,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
