// Masyu, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjYsImMiOjYsImsiOiIuLi53dy53Li4uLi53Li53Li4uLi4uYi4uLi4uLi4ud3cuLi4iLCJuIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[2,1],[3,1]] },
    // 2
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 3
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[4,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 6
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[30,1],[36,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 9
    { hint: "A white pearl goes straight through.",
      set: [[42,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 11
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[17,1],[18,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2],[51,2]] },
    // 13
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[12,1],[13,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 15
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[52,1],[58,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2],[46,2]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2],[24,2]] },
    // 18
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[25,1],[26,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 21
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[27,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2],[44,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 47
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
