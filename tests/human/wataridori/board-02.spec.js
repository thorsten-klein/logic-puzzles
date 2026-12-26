// Wataridori, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NSwiZyI6IjAxMDEwNDA0MDMwMTAxMDQwNDAzMDIwMjAyMDQwMzAyMDIwMDA0MDQwMjAyMDAwMDAwIiwibyI6Ii4wMS4uMDMuLi4uMC4wLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose B1–C1 gets a line.\nNow the line from the circle at C1 passes through more than 1 rooms. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 2
    { hint: "Suppose A2–B2 gets a line.\nNow the line from the circle at B2 passes through 1 rooms, not 3. So A2–B2 gets a cross.",
      set: [[4,2]] },
    // 3
    { hint: "Suppose B1–B2 gets a line.\nNow the line from the circle at B2 passes through 1 rooms, not 3. So B1–B2 gets a cross.",
      set: [[21,2]] },
    // 4
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[0,1]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[20,1]] },
    // 6
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[25,2]] },
    // 7
    { hint: "Suppose B2–B3 gets a line.\nNow the line from the circle at B2 passes through 2 rooms, not 3. So B2–B3 gets a cross.",
      set: [[26,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[5,1]] },
    // 9
    { hint: "A line here would join two different numbers.",
      set: [[22,2]] },
    // 10
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[2,1]] },
    // 11
    { hint: "Suppose D1–E1 gets a line.\nNow the line from the circle at C1 passes through more than 1 rooms. So D1–E1 gets a cross.",
      set: [[3,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 13
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[24,2]] },
    // 14
    { hint: "A line here would join two different numbers.",
      set: [[6,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 16
    { hint: "Suppose D2–E2 gets a line.\nNow the line from the circle at C1 passes through more than 1 rooms. So D2–E2 gets a cross.",
      set: [[7,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 18
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[29,2]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2],[11,2],[33,2]] },
    // 20
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[34,2]] },
    // 21
    { hint: "Suppose C3–C4 gets a line.\nNow the line from the circle at B2 passes through more than 3 rooms. So C3–C4 gets a cross.",
      set: [[32,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
