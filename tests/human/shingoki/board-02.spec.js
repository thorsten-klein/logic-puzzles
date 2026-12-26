// Shingoki, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shingoki', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2hpbmdva2kiLCJkIjp7InIiOjYsImMiOjYsImsiOiIuLi4uLi4uLi4ud2JiLi4uLi5iLi4uLi4uLi5iLi4uLi4udy4iLCJuIjoiMDAwMDAwMDAwMDM1MzAwMDAwMjAwMDAwMDAwMzAwMDAwMDIwIn19',
  steps: [
    // 1
    { hint: "Suppose E5–E6 gets a line.\nNow the loop can not go straight through the white circle at E6. So E5–E6 gets a cross.",
      set: [[58,2]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[28,1],[29,1]] },
    // 3
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 4
    { hint: "Suppose C6–D6 gets a line.\nNow the lines from the circle at E6 are longer than 2. So C6–D6 gets a cross.",
      set: [[27,2]] },
    // 5
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 6
    { hint: "Suppose D4–D5 gets a line.\nNow the loop can not turn at the black circle at D5. So D4–D5 gets a cross.",
      set: [[51,2]] },
    // 7
    { hint: "Suppose E2–F2 gets a cross.\nThen F1–F2 and F2–F3 get a line: the loop must pass through the cell at F2, and only these sides are open.\nNow the loop can not turn at the black circle at F2. So E2–F2 gets a line.",
      set: [[9,1]] },
    // 8
    { hint: "Suppose D2–E2 gets a cross.\nNow the loop can not go straight through the white circle at E2. So D2–E2 gets a line.",
      set: [[8,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2],[40,2]] },
    // 10
    { hint: "Suppose C2–D2 gets a cross.\nNow the lines from the circle at E2 add up to 2, not 3. So C2–D2 gets a line.",
      set: [[7,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2],[39,2]] },
    // 12
    { hint: "Suppose B2–C2 gets a line.\nNow the lines from the circle at E2 are longer than 3. So B2–C2 gets a cross.",
      set: [[6,2]] },
    // 13
    { hint: "Suppose F1–F2 gets a line.\nNow the lines from the circle at F2 add up to 4, not 5. So F1–F2 gets a cross.",
      set: [[35,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 18
    { hint: "Suppose F3–F4 gets a cross.\nNow the lines from the circle at F2 add up to 4, not 5. So F3–F4 gets a line.",
      set: [[47,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 20
    { hint: "Suppose F4–F5 gets a line.\nNow the lines from the circle at F2 are longer than 5. So F4–F5 gets a cross.",
      set: [[53,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 23
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[23,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2],[46,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 28
    { hint: "Suppose B5–C5 gets a cross.\nNow the lines from the circle at D5 add up to 2, not 3. So B5–C5 gets a line.",
      set: [[21,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2],[56,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 31
    { hint: "Suppose A5–B5 gets a line.\nNow the lines from the circle at D5 are longer than 3. So A5–B5 gets a cross.",
      set: [[20,2]] },
    // 32
    { hint: "Suppose A3–B3 gets a cross.\nThen A2–A3 and A3–A4 get a line: the loop must pass through the cell at A3, and only these sides are open.\nNow the loop can not turn at the black circle at A3. So A3–B3 gets a line.",
      set: [[10,1]] },
    // 33
    { hint: "Suppose A4–B4 gets a cross.\nThen A3–A4 and A4–A5 get a line: the loop must pass through the cell at A4, and only these sides are open.\nNow the loop can not turn at the black circle at A4. So A4–B4 gets a line.",
      set: [[15,1]] },
    // 34
    { hint: "Suppose B4–C4 gets a line.\nNow the lines from the circle at A4 are longer than 2. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 35
    { hint: "Suppose A4–A5 gets a line.\nThen A5–A6 gets a line: the line must go on, and this is its only way out.\nNow the lines from the circle at A4 are longer than 2. So A4–A5 gets a cross.",
      set: [[48,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 43
    { hint: "Suppose B3–C3 gets a cross.\nNow the lines from the circle at A3 add up to 2, not 3. So B3–C3 gets a line.",
      set: [[11,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 45
    { hint: "Suppose C3–D3 gets a line.\nNow the lines from the circle at A3 are longer than 3. So C3–D3 gets a cross.",
      set: [[12,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
