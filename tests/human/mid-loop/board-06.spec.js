// Mid-Loop, board 06 (size 6, Special rule: the loop visits every cell), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mid-loop', 6, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibWlkLWxvb3AiLCJkIjp7Im4iOjYsImMiOiIwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAiLCJlIjoiMSwyMSwzMyw0MyIsImYiOjF9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[59,1]] },
    // 5
    { hint: "The loop passes every dot.",
      set: [[1,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 7
    { hint: "The loop passes every dot.",
      set: [[21,1]] },
    // 8
    { hint: "The loop passes every dot.",
      set: [[33,1]] },
    // 9
    { hint: "The loop passes every dot.",
      set: [[43,1]] },
    // 10
    { hint: "Suppose C1–D1 gets a cross.\nNow the dot between B1 and C1 is not in the middle of its straight line. So C1–D1 gets a line.",
      set: [[2,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 14
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 16
    { hint: "Suppose D2–E2 gets a line.\nNow the dot in the cell at E2 can not be the middle of a straight line. So D2–E2 gets a cross.",
      set: [[8,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 18
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[14,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 20
    { hint: "Suppose D2–D3 gets a line.\nNow the dot between D1 and D2 is not in the middle of its straight line. So D2–D3 gets a cross.",
      set: [[39,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 22
    { hint: "Suppose E3–E4 gets a line.\nNow the dot in the cell at E2 can not be the middle of a straight line. So E3–E4 gets a cross.",
      set: [[46,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 24
    { hint: "Suppose B2–B3 gets a cross.\nThen A2–B2 and B2–C2 get a line: the loop must pass through the cell at B2, and only these sides are open.\nNow the loop closes too early. So B2–B3 gets a line.",
      set: [[37,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2],[11,2]] },
    // 26
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[42,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 30
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[44,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 32
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 35
    { hint: "Suppose B4–C4 gets a line.\nNow the dot between B3 and B4 is not in the middle of its straight line. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 39
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[56,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 41
    { hint: "Suppose C5–D5 gets a line.\nNow the dot between B5 and C5 is not in the middle of its straight line. So C5–D5 gets a cross.",
      set: [[22,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 44
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[51,1]] },
    // 45
    { hint: "Suppose D5–E5 gets a line.\nNow the dot in the cell at D5 can not be the middle of a straight line. So D5–E5 gets a cross.",
      set: [[23,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 49
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[19,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
