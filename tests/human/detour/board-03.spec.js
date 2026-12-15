// Detour, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('detour', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZGV0b3VyIiwiZCI6eyJuIjo2LCJnIjoiMDAwMDA2MDYwNjA0MDEwMTAxMDEwNDA0MDUwMTAxMDEwNDA0MDUwNTA1MDUwNDA0MDUwNTA1MDIwNDA0MDUwNTAzMDIwMjA0IiwiYyI6Ii0xLDMsLTEsLTEsMywzLC0xIn19',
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
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 19
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[1,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 23
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[3,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[42,1]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[45,1]] },
    // 33
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[7,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 37
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[5,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 41
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[21,1]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 48
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[17,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
