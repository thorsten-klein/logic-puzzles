// Miti, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miti', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoibWl0aSIsImQiOnsibiI6NiwiZCI6IjAwMTAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAxMDAifX0',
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
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[1,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 7
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[32,1]] },
    // 8
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[3,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 11
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[8,1]] },
    // 12
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[36,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 14
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[41,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 17
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[42,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 19
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[37,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 21
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[15,2],[43,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 24
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[16,1],[49,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 26
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[47,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 28
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[53,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 31
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[46,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 33
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[52,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 35
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[45,1]] },
    // 36
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[23,2],[51,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2],[50,2]] },
    // 39
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[22,1],[57,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 43
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[26,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 47
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[7,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
