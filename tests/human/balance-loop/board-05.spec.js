// Balance Loop, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('balance-loop', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYmFsYW5jZS1sb29wIiwiZCI6eyJyIjo4LCJjIjo4LCJrIjoiLi4uLi4uLi4uLi5id2IuLi4uLi53Li4uLi53LncuLi5iLmJiLi4uLi4uLi4uYncuLmIuLi4uLmJiLi5iYndiLiIsIm4iOiIwMDAwMDAwMDAwMDUwMDAwMDAwMDAwMDAwMDIwMDAwMDMwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDQwMDAzMjAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[49,1],[104,1]] },
    // 2
    { hint: "Suppose E7–E8 gets a cross.\nThen D8–E8 and E8–F8 get a line: the loop must pass through the cell at E8, and only these sides are open.\nNow the lines from the circle at F8 are longer than 2. So E7–E8 gets a line.",
      set: [[108,1]] },
    // 3
    { hint: "Suppose G7–G8 gets a cross.\nThen F8–G8 and G8–H8 get a line: the loop must pass through the cell at G8, and only these sides are open.\nNow the lines from the circle at F8 are longer than 2. So G7–G8 gets a line.",
      set: [[110,1]] },
    // 4
    { hint: "Suppose G6–G7 gets a line.\nNow the lines from the circle at G6 are longer than 2. So G6–G7 gets a cross.",
      set: [[102,2]] },
    // 5
    { hint: "Suppose G8–H8 gets a line.\nNow the two lines from the black circle at G8 are equally long. So G8–H8 gets a cross.",
      set: [[55,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 8
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[48,1],[103,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 10
    { hint: "Suppose E8–F8 gets a cross.\nNow the two lines from the black circle at G8 are equally long. So E8–F8 gets a line.",
      set: [[53,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[52,2]] },
    // 12
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[51,1],[107,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 14
    { hint: "Suppose H5–H6 gets a cross.\nNow the two lines from the black circle at H7 are equally long. So H5–H6 gets a line.",
      set: [[95,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 16
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[40,1],[94,1]] },
    // 17
    { hint: "Suppose E6–F6 gets a line.\nNow the lines from the circle at G6 are longer than 2. So E6–F6 gets a cross.",
      set: [[39,2]] },
    // 18
    { hint: "Suppose G4–G5 gets a line.\nNow the two lines from the white circle at G6 can not be equally long. So G4–G5 gets a cross.",
      set: [[86,2]] },
    // 19
    { hint: "Suppose E6–E7 gets a line.\nNow the lines from the circle at E8 are longer than 3. So E6–E7 gets a cross.",
      set: [[100,2]] },
    // 20
    { hint: "Suppose F6–F7 gets a line.\nNow the two lines from the black circle at F6 are equally long. So F6–F7 gets a cross.",
      set: [[101,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 24
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2],[99,2]] },
    // 25
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[33,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[87,2]] },
    // 28
    { hint: "Suppose B8–C8 gets a cross.\nNow the two lines from the black circle at D8 are equally long. So B8–C8 gets a line.",
      set: [[50,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 31
    { hint: "Suppose F4–F5 gets a cross.\nNow the two lines from the black circle at F6 are equally long. So F4–F5 gets a line.",
      set: [[85,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 33
    { hint: "Suppose A6–A7 gets a line.\nNow the lines from the circle at A8 are longer than 4. So A6–A7 gets a cross.",
      set: [[96,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 35
    { hint: "Suppose B7–C7 gets a line.\nNow the two lines from the black circle at B7 are equally long. So B7–C7 gets a cross.",
      set: [[43,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[98,2]] },
    // 38
    { hint: "Suppose B5–B6 gets a cross.\nNow the two lines from the black circle at B7 are equally long. So B5–B6 gets a line.",
      set: [[89,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2],[36,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[88,2]] },
    // 41
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[28,1],[80,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2],[81,2]] },
    // 43
    { hint: "Suppose A3–A4 gets a cross.\nNow the two lines from the black circle at A5 are equally long. So A3–A4 gets a line.",
      set: [[72,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 45
    { hint: "Suppose A2–A3 gets a line.\nNow the lines from the circle at A5 are longer than 3. So A2–A3 gets a cross.",
      set: [[64,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 47
    { hint: "Suppose C5–D5 gets a cross.\nThen C4–C5 and C5–C6 get a line: the loop must pass through the cell at C5, and only these sides are open.\nNow the lines from the circle at C4 are longer than 2. So C5–D5 gets a line.",
      set: [[30,1]] },
    // 48
    { hint: "Suppose D5–E5 gets a line.\nNow the two lines from the black circle at D5 are equally long. So D5–E5 gets a cross.",
      set: [[31,2]] },
    // 49
    { hint: "Suppose C5–C6 gets a line.\nNow the two lines from the black circle at C5 are equally long. So C5–C6 gets a cross.",
      set: [[90,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 52
    { hint: "Suppose C3–C4 gets a cross.\nNow the two lines from the black circle at C5 are equally long. So C3–C4 gets a line.",
      set: [[74,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2],[23,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 55
    { hint: "Suppose C2–C3 gets a line.\nNow the two lines from the white circle at C4 can not be equally long. So C2–C3 gets a cross.",
      set: [[66,2]] },
    // 56
    { hint: "Suppose D5–D6 gets a line.\nNow the two lines from the black circle at D5 are equally long. So D5–D6 gets a cross.",
      set: [[91,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[92,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[84,2]] },
    // 61
    { hint: "Suppose D3–D4 gets a cross.\nNow the two lines from the black circle at D5 are equally long. So D3–D4 gets a line.",
      set: [[75,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 63
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[76,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2],[77,2]] },
    // 65
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[16,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 68
    { hint: "Suppose D3–E3 gets a line.\nNow the loop closes too early. So D3–E3 gets a cross.",
      set: [[17,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 70
    { hint: "Suppose D1–D2 gets a line.\nNow the lines from the circle at D2 add up to 4, not 5. So D1–D2 gets a cross.",
      set: [[59,2]] },
    // 71
    { hint: "Suppose E2–E3 gets a line.\nNow the two lines from the white circle at E4 can not be equally long. So E2–E3 gets a cross.",
      set: [[68,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 73
    { hint: "Suppose F3–G3 gets a line.\nNow the two lines from the white circle at E3 can not be equally long. So F3–G3 gets a cross.",
      set: [[19,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 75
    { hint: "Suppose F1–F2 gets a line.\nNow the two lines from the black circle at F2 are equally long. So F1–F2 gets a cross.",
      set: [[61,2]] },
    // 76
    { hint: "Suppose D2–E2 gets a cross.\nThen E1–E2 and E2–F2 get a line: the loop must pass through the cell at E2, and only these sides are open.\nNow the two lines from the black circle at F2 are equally long. So D2–E2 gets a line.",
      set: [[10,1]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 78
    { hint: "Suppose E2–F2 gets a cross.\nNow the lines from the circle at D2 add up to 4, not 5. So E2–F2 gets a line.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
