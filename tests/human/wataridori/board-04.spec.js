// Wataridori, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NiwiZyI6IjA2MDYwNTA1MDUwMTA2MDYwNjA2MDYwMTA2MDYwNjA2MDYwMTAzMDQwMjAxMDEwMTAzMDQwMjAxMDEwMTA0MDQwMjAwMDAwMSIsIm8iOiIuLi4uMDEyLjAuLi4wLi4uLi4uLjAuMC4uLjMuMzAuLi4wMi4ifX0',
  steps: [
    // 1
    { hint: "A line here would join two different numbers.",
      set: [[58,2]] },
    // 2
    { hint: "Suppose E1–F1 gets a line.\nNow the line from the circle at F1 passes through more than 1 rooms. So E1–F1 gets a cross.",
      set: [[4,2]] },
    // 3
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[35,1]] },
    // 4
    { hint: "Suppose E2–F2 gets a line.\nNow the line from the circle at F1 passes through more than 1 rooms. So E2–F2 gets a cross.",
      set: [[9,2]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 6
    { hint: "Suppose E3–F3 gets a line.\nNow the line from the circle at F1 passes through more than 1 rooms. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 8
    { hint: "Suppose E5–F5 gets a line.\nNow the line from the circle at E5 passes through 1 rooms, not 3. So E5–F5 gets a cross.",
      set: [[24,2]] },
    // 9
    { hint: "Suppose D6–E6 gets a line.\nNow the line from the circle at E6 passes through 1 rooms, not 2. So D6–E6 gets a cross.",
      set: [[28,2]] },
    // 10
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[29,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[53,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 14
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[18,2],[46,2],[52,2]] },
    // 15
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[23,1]] },
    // 16
    { hint: "Suppose C5–D5 gets a line.\nNow the line from the circle at C5 passes through 2 rooms, not 3. So C5–D5 gets a cross.",
      set: [[22,2]] },
    // 17
    { hint: "Suppose A2–A3 gets a line.\nNow the line from the circle at A2 passes through 1 rooms, not 2. So A2–A3 gets a cross.",
      set: [[36,2]] },
    // 18
    { hint: "Suppose C4–C5 gets a line.\nNow the line from the circle at C5 passes through 1 rooms, not 3. So C4–C5 gets a cross.",
      set: [[50,2]] },
    // 19
    { hint: "Suppose D5–D6 gets a line.\nNow the line from the circle at E5 passes through 2 rooms, not 3. So D5–D6 gets a cross.",
      set: [[57,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 21
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[27,1]] },
    // 22
    { hint: "Suppose C4–D4 gets a line.\nNow the line from the circle at E5 passes through 2 rooms, not 3. So C4–D4 gets a cross.",
      set: [[17,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 24
    { hint: "Suppose C5–C6 gets a line.\nNow the line from the circle at C5 passes through 2 rooms, not 3. So C5–C6 gets a cross.",
      set: [[56,2]] },
    // 25
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[21,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 27
    { hint: "Suppose B5–B6 gets a line.\nNow the line from the circle at C5 enters a room twice. So B5–B6 gets a cross.",
      set: [[55,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 30
    { hint: "Suppose A5–B5 gets a line.\nNow the line from the circle at C5 enters a room twice. So A5–B5 gets a cross.",
      set: [[20,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 33
    { hint: "Suppose A4–B4 gets a line.\nNow the line from the circle at C5 enters a room twice. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 35
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[10,2]] },
    // 36
    { hint: "Suppose B4–C4 gets a line.\nNow the line from the circle at C4 enters a room twice. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 38
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[44,1]] },
    // 39
    { hint: "Suppose B3–C3 gets a line.\nNow the line from the circle at C4 enters a room twice. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 41
    { hint: "A line here would join two different numbers.",
      set: [[5,2]] },
    // 42
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[30,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 44
    { hint: "A line here would join two different numbers.",
      set: [[31,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 47
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[7,2],[32,2],[38,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 50
    { hint: "This cell already has two lines.",
      set: [[13,2],[39,2]] },
    // 51
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[40,2]] },
    // 52
    { hint: "Suppose D1–D2 gets a line.\nNow the line from the circle at A2 enters a room twice. So D1–D2 gets a cross.",
      set: [[33,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
