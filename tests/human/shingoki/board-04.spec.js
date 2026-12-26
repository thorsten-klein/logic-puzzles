// Shingoki, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shingoki', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2hpbmdva2kiLCJkIjp7InIiOjgsImMiOjgsImsiOiIuLmJ3Yi4uLi4uLi4uLi4uLncuLi4uLi4uLi4uLi5iLncuLi4uLi5iLi4uLmIuLi4uLi4uLi53Li4uLi5iLmIuIiwibiI6IjAwNDA1MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDMwMzAwMDAwMDIwMDAwNjAwMDAwMDAwMDIwMDAwMDQwNDAifX0',
  steps: [
    // 1
    { hint: "Suppose A5–B5 gets a line.\nNow the loop can not go straight through the white circle at A5. So A5–B5 gets a cross.",
      set: [[28,2]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[80,1],[88,1]] },
    // 3
    { hint: "Suppose D1–D2 gets a line.\nNow the loop can not go straight through the white circle at D1. So D1–D2 gets a cross.",
      set: [[59,2]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[3,1]] },
    // 5
    { hint: "Suppose B1–C1 gets a line.\nNow the loop can not turn at the black circle at C1. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 7
    { hint: "Suppose E1–F1 gets a line.\nNow the loop can not turn at the black circle at E1. So E1–F1 gets a cross.",
      set: [[4,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 9
    { hint: "Suppose C2–C3 gets a cross.\nNow the lines from the circle at C1 add up to 3, not 4. So C2–C3 gets a line.",
      set: [[66,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2],[9,2]] },
    // 11
    { hint: "Suppose E2–E3 gets a cross.\nNow the lines from the circle at E1 add up to 3, not 5. So E2–E3 gets a line.",
      set: [[68,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2],[11,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[67,2]] },
    // 14
    { hint: "Suppose C3–C4 gets a line.\nNow the lines from the circle at C1 are longer than 4. So C3–C4 gets a cross.",
      set: [[74,2]] },
    // 15
    { hint: "Suppose E3–E4 gets a cross.\nNow the lines from the circle at E1 add up to 4, not 5. So E3–E4 gets a line.",
      set: [[76,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2],[18,2]] },
    // 17
    { hint: "Suppose E4–E5 gets a line.\nNow the lines from the circle at E1 are longer than 5. So E4–E5 gets a cross.",
      set: [[84,2]] },
    // 18
    { hint: "Suppose G5–H5 gets a cross.\nThen H4–H5 and H5–H6 get a line: the loop must pass through the cell at H5, and only these sides are open.\nNow the loop can not turn at the black circle at H5. So G5–H5 gets a line.",
      set: [[34,1]] },
    // 19
    { hint: "Suppose F5–G5 gets a line.\nNow the lines from the circle at H5 are longer than 2. So F5–G5 gets a cross.",
      set: [[33,2]] },
    // 20
    { hint: "Suppose E7–E8 gets a cross.\nThen D8–E8 and E8–F8 get a line: the loop must pass through the cell at E8, and only these sides are open.\nNow the loop can not turn at the black circle at E8. So E7–E8 gets a line.",
      set: [[108,1]] },
    // 21
    { hint: "Suppose G7–G8 gets a cross.\nThen F8–G8 and G8–H8 get a line: the loop must pass through the cell at G8, and only these sides are open.\nNow the loop can not turn at the black circle at G8. So G7–G8 gets a line.",
      set: [[110,1]] },
    // 22
    { hint: "Suppose F7–G7 gets a line.\nNow the loop can not go straight through the white circle at G7. So F7–G7 gets a cross.",
      set: [[47,2]] },
    // 23
    { hint: "Suppose G7–H7 gets a line.\nNow the loop can not go straight through the white circle at G7. So G7–H7 gets a cross.",
      set: [[48,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 25
    { hint: "Suppose G5–G6 gets a line.\nNow the lines from the circle at G7 are longer than 2. So G5–G6 gets a cross.",
      set: [[94,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 27
    { hint: "Suppose G4–H4 gets a line.\nNow the lines from the circle at G4 add up to 2, not 3. So G4–H4 gets a cross.",
      set: [[27,2]] },
    // 28
    { hint: "Suppose F4–G4 gets a cross.\nNow the loop can not turn at the black circle at G4. So F4–G4 gets a line.",
      set: [[26,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 30
    { hint: "Suppose E4–F4 gets a cross.\nNow the lines from the circle at G4 add up to 2, not 3. So E4–F4 gets a line.",
      set: [[25,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2],[85,2]] },
    // 33
    { hint: "Suppose G8–H8 gets a line.\nNow the lines from the circle at G8 add up to 3, not 4. So G8–H8 gets a cross.",
      set: [[55,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[103,2]] },
    // 37
    { hint: "Suppose E8–F8 gets a cross.\nNow the lines from the circle at G8 add up to 3, not 4. So E8–F8 gets a line.",
      set: [[53,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 40
    { hint: "Suppose E6–E7 gets a cross.\nNow the lines from the circle at E8 add up to 3, not 4. So E6–E7 gets a line.",
      set: [[100,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2],[46,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[101,2]] },
    // 43
    { hint: "Suppose E5–E6 gets a line.\nNow the loop can not turn at the black circle at E6. So E5–E6 gets a cross.",
      set: [[92,2]] },
    // 44
    { hint: "Suppose E6–F6 gets a line.\nThen F6–G6 gets a cross: a line here would close a small loop too early. The loop must be one single ring.\nNow the lines from the circle at E6 add up to 3, not 6. So E6–F6 gets a cross.",
      set: [[39,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 46
    { hint: "Suppose C6–D6 gets a cross.\nNow the lines from the circle at E6 add up to 3, not 6. So C6–D6 gets a line.",
      set: [[37,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2],[99,2]] },
    // 48
    { hint: "Suppose B6–C6 gets a cross.\nNow the lines from the circle at E6 add up to 4, not 6. So B6–C6 gets a line.",
      set: [[36,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[90,2],[98,2]] },
    // 50
    { hint: "Suppose A6–B6 gets a cross.\nNow the lines from the circle at E6 add up to 5, not 6. So A6–B6 gets a line.",
      set: [[35,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2],[97,2]] },
    // 53
    { hint: "Suppose A3–A4 gets a cross.\nNow the lines from the circle at A5 add up to 2, not 3. So A3–A4 gets a line.",
      set: [[72,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 55
    { hint: "Suppose A2–A3 gets a line.\nNow the lines from the circle at A5 are longer than 3. So A2–A3 gets a cross.",
      set: [[64,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 57
    { hint: "Suppose B3–C3 gets a cross.\nNow the loop can not go straight through the white circle at B3. So B3–C3 gets a line.",
      set: [[15,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2],[73,2]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 61
    { hint: "Suppose H3–H4 gets a line.\nThen H4–H5 gets a line: the line must go on, and this is its only way out.\nNow the lines from the circle at H5 are longer than 2. So H3–H4 gets a cross.",
      set: [[79,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
