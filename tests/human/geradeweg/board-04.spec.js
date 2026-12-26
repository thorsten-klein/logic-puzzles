// Geradeweg, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('geradeweg', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZ2VyYWRld2VnIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiLjQuLi4uLi4uLi4yLi4uLi4yLi4uLjEuMS4uLi4uMi4zLi42Li4uLi4uLjEuMS4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B1–C1 gets a cross.\nThen B1–B2 and A1–B1 get a line: the loop must pass through the cell at B1, and only these sides are open.\nNow the straight line through the circle at B1 can not have length 4. So B1–C1 gets a line.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose A5–A6 gets a cross.\nThen A6–A7 and A6–B6 get a line: the loop must pass through the cell at A6, and only these sides are open.\nNow the straight line through the circle at A6 can not have length 6. So A5–A6 gets a line.",
      set: [[70,1]] },
    // 3
    { hint: "Suppose B6–B7 gets a cross.\nThen A7–B7 and B7–C7 get a line: the loop must pass through the cell at B7, and only these sides are open.\nNow the straight line through the circle at B7 can not have length 1. So B6–B7 gets a line.",
      set: [[78,1]] },
    // 4
    { hint: "Suppose B5–B6 gets a line.\nNow the straight line through the circle at B7 can not have length 1. So B5–B6 gets a cross.",
      set: [[71,2]] },
    // 5
    { hint: "Suppose A6–B6 gets a line.\nThen B6–C6 gets a cross: the cell at B6 already has two lines. No more lines can touch it.\nNow the straight line through the circle at A6 can not have length 6. So A6–B6 gets a cross.",
      set: [[30,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 10
    { hint: "Suppose A4–A5 gets a cross.\nNow the straight line through the circle at A6 can not have length 6. So A4–A5 gets a line.",
      set: [[63,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 12
    { hint: "Suppose A3–A4 gets a cross.\nNow the straight line through the circle at A6 can not have length 6. So A3–A4 gets a line.",
      set: [[56,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 14
    { hint: "Suppose A2–A3 gets a cross.\nNow the straight line through the circle at A6 can not have length 6. So A2–A3 gets a line.",
      set: [[49,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 16
    { hint: "Suppose A1–A2 gets a cross.\nNow the straight line through the circle at A6 can not have length 6. So A1–A2 gets a line.",
      set: [[42,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 20
    { hint: "Suppose C1–D1 gets a cross.\nNow the straight line through the circle at B1 can not have length 4. So C1–D1 gets a line.",
      set: [[2,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 22
    { hint: "Suppose D1–E1 gets a cross.\nNow the straight line through the circle at B1 can not have length 4. So D1–E1 gets a line.",
      set: [[3,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 24
    { hint: "Suppose E1–F1 gets a line.\nNow the straight line through the circle at B1 can not have length 4. So E1–F1 gets a cross.",
      set: [[4,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 26
    { hint: "Suppose D2–E2 gets a line.\nNow the straight line through the circle at E2 can not have length 2. So D2–E2 gets a cross.",
      set: [[9,2]] },
    // 27
    { hint: "Suppose E2–F2 gets a line.\nNow the straight line through the circle at E2 can not have length 2. So E2–F2 gets a cross.",
      set: [[10,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 29
    { hint: "Suppose E3–E4 gets a line.\nNow the straight line through the circle at E2 can not have length 2. So E3–E4 gets a cross.",
      set: [[60,2]] },
    // 30
    { hint: "Suppose B4–C4 gets a cross.\nThen B3–B4 and B4–B5 get a line: the loop must pass through the cell at B4, and only these sides are open.\nNow the straight line through the circle at B4 can not have length 1. So B4–C4 gets a line.",
      set: [[19,1]] },
    // 31
    { hint: "Suppose C4–D4 gets a line.\nNow the straight line through the circle at B4 can not have length 1. So C4–D4 gets a cross.",
      set: [[20,2]] },
    // 32
    { hint: "Suppose D4–E4 gets a cross.\nThen D3–D4 and D4–D5 get a line: the loop must pass through the cell at D4, and only these sides are open.\nNow the straight line through the circle at D4 can not have length 1. So D4–E4 gets a line.",
      set: [[21,1]] },
    // 33
    { hint: "Suppose E4–F4 gets a line.\nNow the straight line through the circle at D4 can not have length 1. So E4–F4 gets a cross.",
      set: [[22,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 35
    { hint: "Suppose D5–E5 gets a line.\nNow the straight line through the circle at E5 can not have length 3. So D5–E5 gets a cross.",
      set: [[27,2]] },
    // 36
    { hint: "Suppose E5–F5 gets a line.\nNow the straight line through the circle at E5 can not have length 3. So E5–F5 gets a cross.",
      set: [[28,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 38
    { hint: "Suppose E6–E7 gets a cross.\nNow the straight line through the circle at E5 can not have length 3. So E6–E7 gets a line.",
      set: [[81,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2],[34,2]] },
    // 40
    { hint: "Suppose D6–D7 gets a cross.\nThen C7–D7 and D7–E7 get a line: the loop must pass through the cell at D7, and only these sides are open.\nNow the straight line through the circle at D7 can not have length 1. So D6–D7 gets a line.",
      set: [[80,1]] },
    // 41
    { hint: "Suppose D5–D6 gets a line.\nNow the straight line through the circle at D7 can not have length 1. So D5–D6 gets a cross.",
      set: [[73,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2],[79,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 47
    { hint: "Suppose B5–C5 gets a cross.\nThen C4–C5 and C5–D5 get a line: the loop must pass through the cell at C5, and only these sides are open.\nNow the straight line through the circle at C5 can not have length 2. So B5–C5 gets a line.",
      set: [[25,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 50
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[65,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 55
    { hint: "Suppose D2–D3 gets a line.\nNow the straight line through the circle at D3 can not have length 2. So D2–D3 gets a cross.",
      set: [[52,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 57
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
