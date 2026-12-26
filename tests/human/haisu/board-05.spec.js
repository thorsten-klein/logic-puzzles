// Haisu, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('haisu', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiaGFpc3UiLCJkIjp7Im4iOjYsInMiOjIwLCJ0IjoyMSwiZyI6IjAyMDIwMjA2MDAwMDAyMDIwMjA2MDUwNTAyMDIwMTA1MDUwNTAzMDIwMTAxMDEwNTAzMDEwMTA0MDEwNTAxMDEwMTA0MDQwNSIsImMiOiItMSwtMSwtMSwtMSwtMSwtMSwtMSIsImUiOiIwMDAwMDAyMjAyMDAwMjAyMjAwMjA0NDIwMDMwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[0,1],[30,1]] },
    // 2
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[4,1],[35,1]] },
    // 3
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[25,1],[54,1]] },
    // 4
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[29,1],[59,1]] },
    // 5
    { hint: "Suppose B4–C4 gets a line.\nNow the line comes to the cell at B4 on visit 1 of the room, not on visit 2. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 6
    { hint: "Suppose C4–D4 gets a line.\nNow the line comes to the cell at D4 on visit 1 of the room, not on visit 4. So C4–D4 gets a cross.",
      set: [[17,2]] },
    // 7
    { hint: "Suppose C4–C5 gets a line.\nNow the line comes to the cell at C5 on visit 1 of the room, not on visit 3. So C4–C5 gets a cross.",
      set: [[50,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[44,1]] },
    // 9
    { hint: "Suppose B3–C3 gets a line.\nNow the line comes to the cell at B3 on visit 1 of the room, not on visit 2. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 10
    { hint: "Suppose C3–D3 gets a line.\nNow the line comes to the cell at D3 on visit 1 of the room, not on visit 2. So C3–D3 gets a cross.",
      set: [[12,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 12
    { hint: "Suppose B2–C2 gets a line.\nNow the line comes to the cell at B2 on visit 1 of the room, not on visit 2. So B2–C2 gets a cross.",
      set: [[6,2]] },
    // 13
    { hint: "Suppose C2–D2 gets a line.\nNow the line comes to the cell at D2 on visit 1 of the room, not on visit 2. So C2–D2 gets a cross.",
      set: [[7,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 15
    { hint: "Suppose B1–C1 gets a line.\nNow the line comes to the cell at A2 on visit 1 of the room, not on visit 2. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 18
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[5,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 21
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[10,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 24
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[15,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 27
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 28
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[55,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 31
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[56,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 34
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[57,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 36
    { hint: "This cell already has two lines.",
      set: [[58,2]] },
    // 37
    { hint: "Suppose D1–D2 gets a line.\nNow the line comes to the cell at D2 on visit 1 of the room, not on visit 2. So D1–D2 gets a cross.",
      set: [[33,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 39
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 40
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[8,1],[39,1]] },
    // 41
    { hint: "Suppose E3–F3 gets a cross.\nThen F2–F3 and F3–F4 get a line: every cell is used, and the cell at F3 has only these two sides open.\nNow the line comes to the cell at F4 on visit 1 of the room, not on visit 2. So E3–F3 gets a line.",
      set: [[14,1]] },
    // 42
    { hint: "Suppose F2–F3 gets a line.\nNow the line comes to the cell at E3 on visit 1 of the room, not on visit 2. So F2–F3 gets a cross.",
      set: [[41,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 44
    { hint: "This cell already has two lines.",
      set: [[40,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 46
    { hint: "Suppose D3–D4 gets a line.\nNow the line comes to the cell at D4 on visit 2 of the room, not on visit 4. So D3–D4 gets a cross.",
      set: [[45,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 48
    { hint: "This cell already has two lines.",
      set: [[46,2]] },
    // 49
    { hint: "Suppose E4–F4 gets a line.\nNow the line comes to the cell at E4 on visit 2 of the room, not on visit 4. So E4–F4 gets a cross.",
      set: [[19,2]] },
    // 50
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[18,1],[52,1]] },
    // 51
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[51,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
