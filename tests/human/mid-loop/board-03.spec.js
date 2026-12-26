// Mid-Loop, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mid-loop', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWlkLWxvb3AiLCJkIjp7Im4iOjcsImMiOiIwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwIiwiZSI6IjE4LDMwLDM0LDM4LDQzLDQ5LDUxLDY3LDc3In19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[77,1]] },
    // 2
    { hint: "The loop passes every dot.",
      set: [[18,1]] },
    // 3
    { hint: "The loop passes every dot.",
      set: [[30,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[70,2]] },
    // 5
    { hint: "The loop passes every dot.",
      set: [[34,1]] },
    // 6
    { hint: "The loop passes every dot.",
      set: [[38,1]] },
    // 7
    { hint: "The loop passes every dot.",
      set: [[43,1]] },
    // 8
    { hint: "The loop passes every dot.",
      set: [[49,1]] },
    // 9
    { hint: "The loop passes every dot.",
      set: [[51,1]] },
    // 10
    { hint: "The loop passes every dot.",
      set: [[67,1]] },
    // 11
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[78,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 14
    { hint: "Suppose B4–C4 gets a line.\nNow the dot between A4 and B4 is not in the middle of its straight line. So B4–C4 gets a cross.",
      set: [[19,2]] },
    // 15
    { hint: "Suppose B6–C6 gets a line.\nNow the dot between A6 and B6 is not in the middle of its straight line. So B6–C6 gets a cross.",
      set: [[31,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 17
    { hint: "Suppose A5–B5 gets a line.\nNow the dot in the cell at B5 can not be the middle of a straight line. So A5–B5 gets a cross.",
      set: [[24,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 21
    { hint: "Suppose A2–B2 gets a line.\nNow the dot between A2 and A3 is not in the middle of its straight line. So A2–B2 gets a cross.",
      set: [[6,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[1,2]] },
    // 25
    { hint: "Suppose B5–C5 gets a line.\nNow the dot in the cell at B5 can not be the middle of a straight line. So B5–C5 gets a cross.",
      set: [[25,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 28
    { hint: "Suppose D7–E7 gets a cross.\nNow the dot between C7 and D7 is not in the middle of its straight line. So D7–E7 gets a line.",
      set: [[39,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 30
    { hint: "Suppose E7–F7 gets a cross.\nNow the dot between C7 and D7 is not in the middle of its straight line. So E7–F7 gets a line.",
      set: [[40,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 32
    { hint: "Suppose F7–G7 gets a line.\nNow the dot between C7 and D7 is not in the middle of its straight line. So F7–G7 gets a cross.",
      set: [[41,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2],[75,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 37
    { hint: "Suppose D6–E6 gets a line.\nNow the dot between E6 and F6 is not in the middle of its straight line. So D6–E6 gets a cross.",
      set: [[33,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2],[28,2]] },
    // 40
    { hint: "Suppose D4–E4 gets a line.\nNow the dot between E4 and E5 is not in the middle of its straight line. So D4–E4 gets a cross.",
      set: [[21,2]] },
    // 41
    { hint: "Suppose E4–F4 gets a line.\nNow the dot between E4 and E5 is not in the middle of its straight line. So E4–F4 gets a cross.",
      set: [[22,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 43
    { hint: "Suppose B2–B3 gets a line.\nNow the dot between B1 and B2 is not in the middle of its straight line. So B2–B3 gets a cross.",
      set: [[50,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2],[44,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 48
    { hint: "Suppose E2–E3 gets a line.\nNow the dot between E4 and E5 is not in the middle of its straight line. So E2–E3 gets a cross.",
      set: [[53,2]] },
    // 49
    { hint: "Suppose C3–C4 gets a line.\nNow the dot between C2 and C3 is not in the middle of its straight line. So C3–C4 gets a cross.",
      set: [[58,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 51
    { hint: "Suppose D3–E3 gets a cross.\nNow the dot in the cell at D3 can not be the middle of a straight line. So D3–E3 gets a line.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
