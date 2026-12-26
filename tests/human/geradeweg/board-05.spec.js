// Geradeweg, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('geradeweg', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZ2VyYWRld2VnIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiLjEuLi4uLi4uLjMuLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uNy4uLjYuLi4uNC4uLi4uLiIsInByZXNldCI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[96,1],[104,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 3
    { hint: "Suppose B8–C8 gets a cross.\nNow the straight line through the circle at B8 can not have length 4. So B8–C8 gets a line.",
      set: [[50,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 5
    { hint: "Suppose C8–D8 gets a cross.\nNow the straight line through the circle at B8 can not have length 4. So C8–D8 gets a line.",
      set: [[51,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 7
    { hint: "Suppose D8–E8 gets a cross.\nNow the straight line through the circle at B8 can not have length 4. So D8–E8 gets a line.",
      set: [[52,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 9
    { hint: "Suppose E8–F8 gets a line.\nNow the straight line through the circle at B8 can not have length 4. So E8–F8 gets a cross.",
      set: [[53,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 11
    { hint: "Suppose D7–E7 gets a line.\nNow the straight line through the circle at E7 can not have length 6. So D7–E7 gets a cross.",
      set: [[45,2]] },
    // 12
    { hint: "Suppose E7–F7 gets a line.\nNow the straight line through the circle at E7 can not have length 6. So E7–F7 gets a cross.",
      set: [[46,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 14
    { hint: "Suppose A5–A6 gets a cross.\nNow the straight line through the circle at A7 can not have length 7. So A5–A6 gets a line.",
      set: [[88,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 16
    { hint: "Suppose A4–A5 gets a cross.\nNow the straight line through the circle at A7 can not have length 7. So A4–A5 gets a line.",
      set: [[80,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 18
    { hint: "Suppose A3–A4 gets a cross.\nNow the straight line through the circle at A7 can not have length 7. So A3–A4 gets a line.",
      set: [[72,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 20
    { hint: "Suppose A2–A3 gets a cross.\nNow the straight line through the circle at A7 can not have length 7. So A2–A3 gets a line.",
      set: [[64,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 22
    { hint: "Suppose A1–A2 gets a cross.\nNow the straight line through the circle at A7 can not have length 7. So A1–A2 gets a line.",
      set: [[56,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 25
    { hint: "Suppose B1–C1 gets a line.\nNow the straight line through the circle at B1 can not have length 1. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 27
    { hint: "Suppose B2–B3 gets a line.\nNow the straight line through the circle at B1 can not have length 1. So B2–B3 gets a cross.",
      set: [[65,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 29
    { hint: "Suppose C2–D2 gets a cross.\nNow the straight line through the circle at C2 can not have length 3. So C2–D2 gets a line.",
      set: [[9,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2],[66,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 32
    { hint: "Suppose D2–E2 gets a cross.\nNow the straight line through the circle at C2 can not have length 3. So D2–E2 gets a line.",
      set: [[10,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2],[67,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 35
    { hint: "Suppose E2–F2 gets a line.\nNow the straight line through the circle at C2 can not have length 3. So E2–F2 gets a cross.",
      set: [[11,2]] },
    // 36
    { hint: "Suppose E5–E6 gets a cross.\nNow the straight line through the circle at E7 can not have length 6. So E5–E6 gets a line.",
      set: [[92,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2],[39,2]] },
    // 38
    { hint: "Suppose E4–E5 gets a cross.\nNow the straight line through the circle at E7 can not have length 6. So E4–E5 gets a line.",
      set: [[84,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2],[32,2]] },
    // 40
    { hint: "Suppose E3–E4 gets a cross.\nNow the straight line through the circle at E7 can not have length 6. So E3–E4 gets a line.",
      set: [[76,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2],[25,2]] },
    // 42
    { hint: "Suppose E2–E3 gets a cross.\nNow the straight line through the circle at E7 can not have length 6. So E2–E3 gets a line.",
      set: [[68,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
