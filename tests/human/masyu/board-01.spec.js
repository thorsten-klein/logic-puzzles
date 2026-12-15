// Masyu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjUsImMiOjUsImsiOiIuLi4uLi4uLncuLi53LmJ3LncuLi4uLi4uIiwibiI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[10,1],[11,1]] },
    // 2
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2],[33,2]] },
    // 3
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[6,1],[7,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 5
    { hint: "A white pearl goes straight through.",
      set: [[9,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2],[32,2]] },
    // 7
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[34,1],[39,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 14
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[30,1],[35,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 17
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[13,1],[14,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[8,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 27
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[4,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 30
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[21,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
