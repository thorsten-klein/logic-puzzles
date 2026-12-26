// Wataridori, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NCwiZyI6IjAxMDEwMTAxMDEwMTAxMDIwMDAxMDEwMjAwMDEwMTAyIiwibyI6Ii4uLjAuMDAuMi4uLjAuMS4ifX0',
  steps: [
    // 1
    { hint: "Suppose C4–D4 gets a line.\nNow the line from the circle at C4 passes through more than 1 rooms. So C4–D4 gets a cross.",
      set: [[11,2]] },
    // 2
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[23,2]] },
    // 3
    { hint: "Suppose A3–A4 gets a line.\nNow the line from the circle at A3 passes through 1 rooms, not 2. So A3–A4 gets a cross.",
      set: [[20,2]] },
    // 4
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[9,1]] },
    // 5
    { hint: "Suppose B4–C4 gets a line.\nNow the line from the circle at C4 passes through more than 1 rooms. So B4–C4 gets a cross.",
      set: [[10,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 7
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[22,1]] },
    // 8
    { hint: "Suppose A3–B3 gets a line.\nNow the line from the circle at A3 enters a room twice. So A3–B3 gets a cross.",
      set: [[6,2]] },
    // 9
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[16,1]] },
    // 10
    { hint: "Suppose B3–C3 gets a line.\nNow the line from the circle at C4 passes through more than 1 rooms. So B3–C3 gets a cross.",
      set: [[7,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[3,2],[4,2],[13,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 16
    { hint: "Suppose C3–D3 gets a line.\nNow the line from the circle at C4 passes through more than 1 rooms. So C3–D3 gets a cross.",
      set: [[8,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 18
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[5,2],[14,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
