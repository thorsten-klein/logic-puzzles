// Mid-Loop, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mid-loop', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWlkLWxvb3AiLCJkIjp7Im4iOjcsImMiOiIwMDAwMDAwMTAwMTAwMDAwMDAxMDAwMTAwMTAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwIiwiZSI6IjEsMjUsMzEsMzgsNzUsNzgsODEifX0',
  steps: [
    // 1
    { hint: "The loop passes every dot.",
      set: [[1,1]] },
    // 2
    { hint: "The loop passes every dot.",
      set: [[25,1]] },
    // 3
    { hint: "The loop passes every dot.",
      set: [[31,1]] },
    // 4
    { hint: "The loop passes every dot.",
      set: [[38,1]] },
    // 5
    { hint: "The loop passes every dot.",
      set: [[75,1]] },
    // 6
    { hint: "The loop passes every dot.",
      set: [[78,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2],[71,2]] },
    // 8
    { hint: "The loop passes every dot.",
      set: [[81,1]] },
    // 9
    { hint: "Suppose A2–B2 gets a line.\nNow the dot in the cell at A2 can not be the middle of a straight line. So A2–B2 gets a cross.",
      set: [[6,2]] },
    // 10
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[42,1],[49,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 13
    { hint: "Suppose C1–D1 gets a cross.\nNow the dot between B1 and C1 is not in the middle of its straight line. So C1–D1 gets a line.",
      set: [[2,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 15
    { hint: "Suppose D1–E1 gets a line.\nNow the dot between B1 and C1 is not in the middle of its straight line. So D1–E1 gets a cross.",
      set: [[3,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 17
    { hint: "Suppose C2–D2 gets a line.\nNow the dot in the cell at D2 can not be the middle of a straight line. So C2–D2 gets a cross.",
      set: [[8,2]] },
    // 18
    { hint: "Suppose D2–E2 gets a line.\nNow the dot in the cell at D2 can not be the middle of a straight line. So D2–E2 gets a cross.",
      set: [[9,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 20
    { hint: "Suppose C6–D6 gets a line.\nNow the dot between B6 and C6 is not in the middle of its straight line. So C6–D6 gets a cross.",
      set: [[32,2]] },
    // 21
    { hint: "Suppose A3–A4 gets a line.\nNow the dot in the cell at A2 can not be the middle of a straight line. So A3–A4 gets a cross.",
      set: [[56,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 23
    { hint: "Suppose D3–D4 gets a line.\nNow the dot in the cell at D2 can not be the middle of a straight line. So D3–D4 gets a cross.",
      set: [[59,2]] },
    // 24
    { hint: "Suppose E5–E6 gets a line.\nNow the dot between E6 and E7 is not in the middle of its straight line. So E5–E6 gets a cross.",
      set: [[74,2]] },
    // 25
    { hint: "Suppose E4–E5 gets a line.\nNow the dot in the cell at E5 can not be the middle of a straight line. So E4–E5 gets a cross.",
      set: [[67,2]] },
    // 26
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[27,1],[28,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2],[68,2]] },
    // 28
    { hint: "Suppose C5–D5 gets a line.\nNow the dot in the cell at E5 can not be the middle of a straight line. So C5–D5 gets a cross.",
      set: [[26,2]] },
    // 29
    { hint: "Suppose A5–B5 gets a line.\nNow the dot between B5 and C5 is not in the middle of its straight line. So A5–B5 gets a cross.",
      set: [[24,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 31
    { hint: "Suppose A4–B4 gets a line.\nNow the dot in the cell at B4 can not be the middle of a straight line. So A4–B4 gets a cross.",
      set: [[18,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 40
    { hint: "Suppose B4–C4 gets a line.\nNow the dot in the cell at B4 can not be the middle of a straight line. So B4–C4 gets a cross.",
      set: [[19,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[50,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 45
    { hint: "Suppose D7–E7 gets a cross.\nNow the dot between C7 and D7 is not in the middle of its straight line. So D7–E7 gets a line.",
      set: [[39,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 48
    { hint: "Suppose E3–E4 gets a line.\nNow the dot in the cell at E4 can not be the middle of a straight line. So E3–E4 gets a cross.",
      set: [[60,2]] },
    // 49
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[21,1],[22,1]] },
    // 50
    { hint: "Suppose E2–E3 gets a line.\nNow the dot in the cell at E3 can not be the middle of a straight line. So E2–E3 gets a cross.",
      set: [[53,2]] },
    // 51
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[15,1],[16,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[73,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[33,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2],[82,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 64
    { hint: "Suppose F3–G3 gets a line.\nNow the dot in the cell at E3 can not be the middle of a straight line. So F3–G3 gets a cross.",
      set: [[17,2]] },
    // 65
    { hint: "Suppose F4–G4 gets a line.\nNow the dot in the cell at E4 can not be the middle of a straight line. So F4–G4 gets a cross.",
      set: [[23,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
