// Miti, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miti', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoibWl0aSIsImQiOnsibiI6NiwiZCI6IjAwMDAwMDAwMDAxMDAwMTAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAxMDAifX0',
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
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[1,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 7
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[2,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 9
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[3,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 12
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[6,1]] },
    // 13
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[7,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 15
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[39,1]] },
    // 16
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[36,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 19
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[42,1]] },
    // 20
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[41,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 23
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[47,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 25
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[48,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 28
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[49,1]] },
    // 29
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[53,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 32
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[46,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 34
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[52,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 36
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[45,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 38
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[23,2],[51,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 40
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[22,1],[57,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 44
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[26,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2],[56,2]] },
    // 48
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[43,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
