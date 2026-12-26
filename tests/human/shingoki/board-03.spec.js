// Shingoki, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shingoki', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2hpbmdva2kiLCJkIjp7InIiOjcsImMiOjcsImsiOiIuYi4uLi4udy4uLi4uLi4ud3cuLi4uLi4uLi5iLi5iLmIuLi4uYi4uLi5iLi53Li4uIiwibiI6IjA0MDAwMDAwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDIwMDAwMDAzMDAwMDcwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[77,1]] },
    // 2
    { hint: "Suppose A2–B2 gets a line.\nNow the loop can not go straight through the white circle at A2. So A2–B2 gets a cross.",
      set: [[6,2]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[42,1],[49,1]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 5
    { hint: "Suppose B1–C1 gets a line.\nNow the loop can not turn at the black circle at B1. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 7
    { hint: "Suppose B2–B3 gets a cross.\nNow the lines from the circle at B1 add up to 2, not 4. So B2–B3 gets a line.",
      set: [[50,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 9
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[12,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 11
    { hint: "Suppose B3–B4 gets a cross.\nNow the lines from the circle at B1 add up to 3, not 4. So B3–B4 gets a line.",
      set: [[57,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 13
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[18,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 15
    { hint: "Suppose C3–D3 gets a line.\nNow the loop can not go straight through the white circle at C3. So C3–D3 gets a cross.",
      set: [[14,2]] },
    // 16
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[51,1],[58,1]] },
    // 17
    { hint: "Suppose D3–E3 gets a line.\nNow the loop can not go straight through the white circle at D3. So D3–E3 gets a cross.",
      set: [[15,2]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[52,1],[59,1]] },
    // 19
    { hint: "Suppose C1–C2 gets a line.\nNow the lines from the circle at C3 are longer than 2. So C1–C2 gets a cross.",
      set: [[44,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2],[45,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 24
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[20,2]] },
    // 25
    { hint: "Suppose B4–B5 gets a line.\nNow the lines from the circle at B1 are longer than 4. So B4–B5 gets a cross.",
      set: [[64,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 28
    { hint: "Suppose D6–D7 gets a line.\nNow the loop can not go straight through the white circle at D7. So D6–D7 gets a cross.",
      set: [[80,2]] },
    // 29
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[38,1],[39,1]] },
    // 30
    { hint: "Suppose F4–G4 gets a cross.\nThen G3–G4 and G4–G5 get a line: the loop must pass through the cell at G4, and only these sides are open.\nNow the loop can not turn at the black circle at G4. So F4–G4 gets a line.",
      set: [[23,1]] },
    // 31
    { hint: "Suppose C5–C6 gets a cross.\nThen B5–C5 and C5–D5 get a line: the loop must pass through the cell at C5, and only these sides are open.\nNow the loop can not turn at the black circle at C5. So C5–C6 gets a line.",
      set: [[72,1]] },
    // 32
    { hint: "Suppose C6–C7 gets a line.\nNow the lines from the circle at C5 are longer than 2. So C6–C7 gets a cross.",
      set: [[79,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 35
    { hint: "Suppose A5–A6 gets a line.\nNow the lines from the circle at A7 are longer than 7. So A5–A6 gets a cross.",
      set: [[70,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 38
    { hint: "Suppose B5–C5 gets a line.\nNow the lines from the circle at C5 are longer than 2. So B5–C5 gets a cross.",
      set: [[25,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 43
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[73,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 45
    { hint: "Suppose D5–E5 gets a line.\nNow the lines from the circle at C5 are longer than 2. So D5–E5 gets a cross.",
      set: [[27,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 48
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[81,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 50
    { hint: "Suppose E6–F6 gets a line.\nNow the lines from the circle at C6 are longer than 3. So E6–F6 gets a cross.",
      set: [[34,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 52
    { hint: "Suppose E5–F5 gets a cross.\nNow the loop can not turn at the black circle at E5. So E5–F5 gets a line.",
      set: [[28,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2]] },
    // 54
    { hint: "Suppose F7–G7 gets a cross.\nNow the lines from the circle at A7 add up to 6, not 7. So F7–G7 gets a line.",
      set: [[41,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 57
    { hint: "Suppose F6–G6 gets a line.\nThen F5–F6 gets a line: the line must go on, and this is its only way out.\nNow the loop closes too early. So F6–G6 gets a cross.",
      set: [[35,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 60
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[29,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2],[61,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
