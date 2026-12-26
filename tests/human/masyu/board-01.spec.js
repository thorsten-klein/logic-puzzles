// Masyu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjUsImMiOjUsImsiOiIuLmJ3LncuLi4uLi53dy4uLi4uLi4uLncuIiwibiI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[22,1],[27,1]] },
    // 2
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2],[6,2]] },
    // 3
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[2,1],[3,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[1,2]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 7
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[20,1],[25,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 12
    { hint: "A white pearl goes straight through.",
      set: [[32,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2],[10,2]] },
    // 14
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[28,1],[33,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[34,2]] },
    // 19
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[18,1],[19,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[8,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 27
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[12,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 30
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[36,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
