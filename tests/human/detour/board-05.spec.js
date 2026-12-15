// Detour, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('detour', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZGV0b3VyIiwiZCI6eyJuIjo2LCJnIjoiMDEwMTAxMDQwNDA0MDEwMTAxMDQwNDA0MDEwNjAxMDUwMjAzMDYwNjAwMDMwMjAzMDYwNjAwMDMwMzAzMDYwNjAwMDAwMzAzIiwiYyI6IjEsMywtMSw0LDMsMSwtMSJ9fQ',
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
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 6
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[1,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 11
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[3,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 15
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[9,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[47,1]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 25
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 31
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[16,2]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 36
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[17,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 43
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 52
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[57,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
