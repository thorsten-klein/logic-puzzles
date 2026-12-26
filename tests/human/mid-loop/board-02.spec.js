// Mid-Loop, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mid-loop', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWlkLWxvb3AiLCJkIjp7Im4iOjYsImMiOiIwMDAwMDAwMTAwMTAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAiLCJlIjoiMTIsMjgsMzIsNDQsNDcsNTgifX0',
  steps: [
    // 1
    { hint: "The loop passes every dot.",
      set: [[12,1]] },
    // 2
    { hint: "The loop passes every dot.",
      set: [[28,1]] },
    // 3
    { hint: "The loop passes every dot.",
      set: [[32,1]] },
    // 4
    { hint: "The loop passes every dot.",
      set: [[44,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2],[38,2]] },
    // 6
    { hint: "The loop passes every dot.",
      set: [[47,1]] },
    // 7
    { hint: "The loop passes every dot.",
      set: [[58,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 10
    { hint: "Suppose A3–B3 gets a line.\nNow the dot in the cell at A3 can not be the middle of a straight line. So A3–B3 gets a cross.",
      set: [[10,2]] },
    // 11
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[42,1]] },
    // 12
    { hint: "Suppose D3–E3 gets a line.\nNow the dot between C3 and D3 is not in the middle of its straight line. So D3–E3 gets a cross.",
      set: [[13,2]] },
    // 13
    { hint: "Suppose C6–D6 gets a line.\nNow the dot between D6 and E6 is not in the middle of its straight line. So C6–D6 gets a cross.",
      set: [[27,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 15
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[23,2]] },
    // 16
    { hint: "Suppose C4–C5 gets a line.\nNow the dot between C3 and C4 is not in the middle of its straight line. So C4–C5 gets a cross.",
      set: [[50,2]] },
    // 17
    { hint: "Suppose E4–E5 gets a line.\nNow the dot between E5 and E6 is not in the middle of its straight line. So E4–E5 gets a cross.",
      set: [[52,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 21
    { hint: "Suppose E3–F3 gets a line.\nNow the dot between F3 and F4 is not in the middle of its straight line. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 23
    { hint: "Suppose F1–F2 gets a line.\nNow the dot between F3 and F4 is not in the middle of its straight line. So F1–F2 gets a cross.",
      set: [[35,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 26
    { hint: "Suppose D2–E2 gets a cross.\nNow the dot in the cell at E2 can not be the middle of a straight line. So D2–E2 gets a line.",
      set: [[8,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2],[40,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 31
    { hint: "Suppose C2–D2 gets a line.\nNow the dot in the cell at E2 can not be the middle of a straight line. So C2–D2 gets a cross.",
      set: [[7,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 33
    { hint: "Suppose A2–B2 gets a cross.\nNow the dot in the cell at B2 can not be the middle of a straight line. So A2–B2 gets a line.",
      set: [[5,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2],[37,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 43
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[17,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 47
    { hint: "Suppose A4–A5 gets a line.\nNow the dot in the cell at A3 can not be the middle of a straight line. So A4–A5 gets a cross.",
      set: [[48,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
