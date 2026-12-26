// Wataridori, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wataridori', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoid2F0YXJpZG9yaSIsImQiOnsibiI6NiwiZyI6IjAzMDMwNTAxMDEwMTAzMDMwNTA1MDUwMTAzMDMwMzA1MDUwNjA0MDIwMjA2MDYwNjA0MDQwMjA2MDYwNjA0MDQwMDA2MDYwNiIsIm8iOiIuLjMuLi4uLi4wMC4uLi4uLi4uMC4uLjAzNS4uLi4wLjA1MjAifX0',
  steps: [
    // 1
    { hint: "A line here would join two different numbers.",
      set: [[20,2]] },
    // 2
    { hint: "A line here would join two different numbers.",
      set: [[28,2]] },
    // 3
    { hint: "Suppose C6–D6 gets a line.\nNow the line from the circle at D6 passes through 2 rooms, not 5. So C6–D6 gets a cross.",
      set: [[27,2]] },
    // 4
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[57,1]] },
    // 5
    { hint: "Suppose E6–F6 gets a line.\nNow the line from the circle at E6 passes through 1 rooms, not 2. So E6–F6 gets a cross.",
      set: [[29,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[58,1]] },
    // 7
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[59,1]] },
    // 8
    { hint: "A line here would join two different numbers.",
      set: [[23,2]] },
    // 9
    { hint: "Suppose E5–F5 gets a line.\nNow the line from the circle at E6 passes through 1 rooms, not 2. So E5–F5 gets a cross.",
      set: [[24,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 12
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[19,2],[47,2]] },
    // 13
    { hint: "Suppose B4–B5 gets a line.\nNow the line from the circle at B5 passes through 2 rooms, not 5. So B4–B5 gets a cross.",
      set: [[49,2]] },
    // 14
    { hint: "Suppose A5–A6 gets a line.\nNow the line from the circle at A5 passes through 1 rooms, not 3. So A5–A6 gets a cross.",
      set: [[54,2]] },
    // 15
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[48,1]] },
    // 16
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[25,1]] },
    // 17
    { hint: "Suppose A4–B4 gets a line.\nNow the line from the circle at A5 passes through 2 rooms, not 3. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 19
    { hint: "Suppose B5–B6 gets a line.\nNow the line from the circle at B5 passes through 1 rooms, not 5. So B5–B6 gets a cross.",
      set: [[55,2]] },
    // 20
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[21,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 22
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[56,2]] },
    // 23
    { hint: "Suppose C5–D5 gets a line.\nNow the line from the circle at B5 passes through 3 rooms, not 5. So C5–D5 gets a cross.",
      set: [[22,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 26
    { hint: "A line here would join two different numbers.",
      set: [[18,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 28
    { hint: "Suppose E3–F3 gets a line.\nNow the line from the circle at E6 enters a room twice. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 29
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[41,2]] },
    // 30
    { hint: "Suppose B4–C4 gets a line.\nNow the line from the circle at B5 passes through 2 rooms, not 5. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 31
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[43,1]] },
    // 32
    { hint: "Suppose C4–D4 gets a line.\nNow the line from the circle at B5 passes through 3 rooms, not 5. So C4–D4 gets a cross.",
      set: [[17,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 35
    { hint: "A line here would join two different numbers.",
      set: [[13,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 37
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[8,2],[9,2],[34,2]] },
    // 38
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[35,2]] },
    // 39
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[4,2]] },
    // 40
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[3,2]] },
    // 41
    { hint: "Suppose B3–C3 gets a line.\nNow the line from the circle at B4 enters a room twice. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 42
    { hint: "Suppose D2–D3 gets a line.\nNow the line from the circle at D6 passes through 2 rooms, not 5. So D2–D3 gets a cross.",
      set: [[39,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 44
    { hint: "This cell already has two lines.",
      set: [[38,2]] },
    // 45
    { hint: "Suppose C1–D1 gets a line.\nThen D1–D2 gets a line: the line must go on, and this is its only way out.\nNow the line from the circle at C1 enters a room twice. So C1–D1 gets a cross.",
      set: [[2,2]] },
    // 46
    { hint: "A line can not end here, and this cell has only one open side.",
      set: [[33,2]] },
    // 47
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[7,1]] },
    // 48
    { hint: "Suppose C1–C2 gets a line.\nNow the line from the circle at C1 passes through 1 rooms, not 3. So C1–C2 gets a cross.",
      set: [[32,2]] },
    // 49
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[1,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 51
    { hint: "Suppose B1–B2 gets a line.\nNow the line from the circle at C1 enters a room twice. So B1–B2 gets a cross.",
      set: [[31,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 54
    { hint: "Suppose A2–B2 gets a line.\nNow the line from the circle at C1 enters a room twice. So A2–B2 gets a cross.",
      set: [[5,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
