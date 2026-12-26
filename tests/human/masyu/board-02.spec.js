// Masyu, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjYsImMiOjYsImsiOiIuLi4uLi4ud3d3d3cuLi4uLi4uLi4uLi53d3d3dy4uLi4uLi4iLCJuIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[35,1],[41,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 4
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[34,1],[40,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 7
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[33,1],[39,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 10
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[32,1],[38,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[1,2]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 13
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[31,1],[37,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 18
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[48,1],[54,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 21
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[49,1],[55,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 24
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[50,1],[56,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 27
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[51,1],[57,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 30
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[52,1],[58,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 35
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[10,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[15,2]] },
    // 38
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[12,2]] },
    // 39
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[14,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 42
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[17,2]] },
    // 43
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[43,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 47
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[45,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
