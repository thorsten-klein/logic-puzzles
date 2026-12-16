// Masyu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjUsImMiOjUsImsiOiIuLmIuLi53Li4uLncudy4uLi4uLi4uLncuIiwibiI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[22,1],[27,1]] },
    // 2
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2],[6,2]] },
    // 3
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[21,1],[26,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2]] },
    // 5
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[2,1],[3,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[1,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 12
    { hint: "A white pearl goes straight through.",
      set: [[31,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2],[9,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 15
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[18,1],[19,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 18
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[12,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 21
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[36,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 28
    { hint: "A white pearl goes straight through.",
      set: [[33,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2],[11,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
