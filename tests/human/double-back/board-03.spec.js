// Double Back, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-back', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWJhY2siLCJkIjp7Im4iOjYsImciOiIwMTAxMDMwMzAzMDMwMTAxMDEwMTAzMDAwMTAxMDIwNDAzMDAwMjAxMDIwNDAzMDAwMjAyMDIwNDA0MDAwNDA0MDQwNDAwMDAiLCJwcmVzZXQiOiIwMDAxMDAxMTAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2],[38,2]] },
    // 5
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[1,1],[2,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 8
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[41,1],[47,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 10
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[40,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 12
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 13
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 14
    { hint: "Suppose D3–E3 gets a line.\nThen D4–E4, E4–F4 and E4–E5 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at E4. So D3–E3 gets a cross.",
      set: [[13,2]] },
    // 15
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[45,1]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 17
    { hint: "Suppose E4–F4 gets a cross.\nThen E5–F5, D6–E6 and E5–E6 get a line: the loop must visit this region twice, and only these border crossings are left.\nNow the cell at E6 has more than two lines. So E4–F4 gets a line.",
      set: [[19,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2],[52,2]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 21
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[5,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[10,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 26
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[58,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 29
    { hint: "This region is already visited twice. The loop crosses no more of its border.",
      set: [[17,2],[22,2],[55,2],[56,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 31
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[21,1],[50,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 35
    { hint: "Suppose B3–C3 gets a line.\nThen A4–B4, B4–C4 and B4–B5 get a cross: this region is already visited twice. The loop crosses no more of its border.\nNow the loop can no longer pass through the cell at B4. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 39
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
