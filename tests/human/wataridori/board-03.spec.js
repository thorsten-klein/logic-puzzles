// Wataridori, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NSwiZyI6IjAxMDEwMTAxMDIwMTAxMDEwMTAyMDEwNDAwMDAwMjAwMDAwMDAwMDIwMzAwMDAwMDAwIiwibyI6Ii4uLi4uMDIuMC4uMzAuLi4wLi4uLi4uLi4iLCJwcmVzZXQiOiIwMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[24,2]] },
    // 2
    { hint: "A line here would join two different numbers.",
      set: [[26,2]] },
    // 3
    { hint: "Suppose A2–B2 gets a line.\nNow the line from the circle at B2 passes through 1 rooms, not 2. So A2–B2 gets a cross.",
      set: [[4,2]] },
    // 4
    { hint: "Suppose B3–C3 gets a line.\nNow the line from the circle at B3 passes through 2 rooms, not 3. So B3–C3 gets a cross.",
      set: [[9,2]] },
    // 5
    { hint: "Suppose B3–B4 gets a line.\nNow the line from the circle at B3 passes through 2 rooms, not 3. So B3–B4 gets a cross.",
      set: [[31,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[8,1]] },
    // 7
    { hint: "Suppose A2–A3 gets a line.\nNow the line from the circle at B3 passes through 2 rooms, not 3. So A2–A3 gets a cross.",
      set: [[25,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[20,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 11
    { hint: "Suppose B1–B2 gets a line.\nNow the line from the circle at B2 passes through 1 rooms, not 2. So B1–B2 gets a cross.",
      set: [[21,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 13
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[5,1]] },
    // 14
    { hint: "Suppose C2–D2 gets a line.\nNow the line from the circle at B2 passes through 1 rooms, not 2. So C2–D2 gets a cross.",
      set: [[6,2]] },
    // 15
    { hint: "Suppose C1–C2 gets a line.\nNow the line from the circle at B2 passes through 1 rooms, not 2. So C1–C2 gets a cross.",
      set: [[22,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2],[28,2]] },
    // 20
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[29,2]] },
    // 21
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2],[32,2]] },
    // 22
    { hint: "Suppose A4–A5 gets a line.\nNow the line from the circle at B3 passes through more than 3 rooms. So A4–A5 gets a cross.",
      set: [[35,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
