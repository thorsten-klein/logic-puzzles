// Geradeweg, board 06 (size 6, Special rule: the loop visits every cell), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('geradeweg', 6, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ2VyYWRld2VnIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi41Li4uLi4uLjIuLi4uMi4uNS4uLi4uLi4uLi4zLi4uLjUuIiwiZiI6MX19',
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
    { hint: "Suppose E5–F5 gets a line.\nNow the straight line through the circle at F5 can not have length 3. So E5–F5 gets a cross.",
      set: [[24,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 7
    { hint: "Suppose D6–E6 gets a cross.\nNow the straight line through the circle at E6 can not have length 5. So D6–E6 gets a line.",
      set: [[28,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 9
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[23,1],[52,1]] },
    // 10
    { hint: "Suppose C6–D6 gets a cross.\nNow the straight line through the circle at E6 can not have length 5. So C6–D6 gets a line.",
      set: [[27,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 12
    { hint: "Suppose B6–C6 gets a cross.\nNow the straight line through the circle at E6 can not have length 5. So B6–C6 gets a line.",
      set: [[26,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 15
    { hint: "Suppose F3–F4 gets a cross.\nNow the straight line through the circle at F5 can not have length 3. So F3–F4 gets a line.",
      set: [[47,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 17
    { hint: "Suppose F2–F3 gets a line.\nNow the straight line through the circle at F5 can not have length 3. So F2–F3 gets a cross.",
      set: [[41,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 20
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[34,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 22
    { hint: "Suppose D2–E2 gets a cross.\nNow the straight line through the circle at E2 can not have length 2. So D2–E2 gets a line.",
      set: [[8,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[33,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 26
    { hint: "Suppose B1–C1 gets a cross.\nNow the straight line through the circle at C1 can not have length 5. So B1–C1 gets a line.",
      set: [[1,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 29
    { hint: "Suppose C2–D2 gets a line.\nNow the straight line through the circle at E2 can not have length 2. So C2–D2 gets a cross.",
      set: [[7,2]] },
    // 30
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[38,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 32
    { hint: "Suppose C3–D3 gets a line.\nNow the straight line through the circle at D3 can not have length 2. So C3–D3 gets a cross.",
      set: [[12,2]] },
    // 33
    { hint: "Suppose D3–E3 gets a line.\nNow the straight line through the circle at D3 can not have length 2. So D3–E3 gets a cross.",
      set: [[13,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 37
    { hint: "Suppose D4–D5 gets a line.\nNow the straight line through the circle at D3 can not have length 2. So D4–D5 gets a cross.",
      set: [[51,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 40
    { hint: "Suppose A3–A4 gets a cross.\nThen A4–A5 and A4–B4 get a line: the loop must pass through the cell at A4, and only these sides are open.\nNow the straight line through the circle at A4 can not have length 5. So A3–A4 gets a line.",
      set: [[42,1]] },
    // 41
    { hint: "Suppose B4–B5 gets a cross.\nThen A5–B5 and B5–C5 get a line: the loop must pass through the cell at B5, and only these sides are open.\nNow the loop closes too early. So B4–B5 gets a line.",
      set: [[49,1]] },
    // 42
    { hint: "Suppose A4–B4 gets a line.\nThen B3–B4 and B4–C4 get a cross: the cell at B4 already has two lines. No more lines can touch it.\nNow the straight line through the circle at A4 can not have length 5. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 47
    { hint: "Suppose A2–A3 gets a cross.\nNow the straight line through the circle at A4 can not have length 5. So A2–A3 gets a line.",
      set: [[36,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 51
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
