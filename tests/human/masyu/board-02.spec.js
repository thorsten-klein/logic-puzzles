// Masyu, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjYsImMiOjYsImsiOiIuLi4uLi53Lnd3d3cuLi4uLi4uLi4uLi4udy53Lncud3cuLi4iLCJuIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[30,1],[36,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 4
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[35,1],[41,1]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 7
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[34,1],[40,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 10
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[33,1],[39,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 13
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[32,1],[38,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[1,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 18
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[53,1],[59,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 21
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[25,1],[26,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 24
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[20,1],[21,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2]] },
    // 27
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[27,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 29
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[10,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 32
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[12,2]] },
    // 33
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[14,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 36
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[43,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 40
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 46
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[51,1],[57,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
