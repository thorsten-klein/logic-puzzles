// Haisu, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('haisu', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiaGFpc3UiLCJkIjp7Im4iOjYsInMiOjI4LCJ0IjozNCwiZyI6IjAzMDMwMTA0MDQwNjAzMDMwNDA0MDYwNjAyMDMwMDA0MDUwNTAwMDMwMDAwMDUwNTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCIsImMiOiItMSwtMSwtMSwtMSwtMSwtMSwtMSIsImUiOiIwMDAwMDAwMDAwMDAwMDAzMjAwMjMwMDAwMDMwMDQwMDAyMDAifX0',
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
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[28,2],[58,2]] },
    // 6
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[27,1],[57,1]] },
    // 7
    { hint: "Suppose D5–E5 gets a line.\nNow the line comes to the cell at D6 on visit 1 of the room, not on visit 2. So D5–E5 gets a cross.",
      set: [[23,2]] },
    // 8
    { hint: "Suppose E5–F5 gets a line.\nNow the line comes to the cell at F5 on visit 1 of the room, not on visit 4. So E5–F5 gets a cross.",
      set: [[24,2]] },
    // 9
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[52,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 11
    { hint: "Suppose E4–F4 gets a line.\nNow the line comes to the cell at F5 on visit 2 of the room, not on visit 4. So E4–F4 gets a cross.",
      set: [[19,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 13
    { hint: "Suppose E3–E4 gets a line.\nNow the line comes to the cell at E3 on visit 1 of the room, not on visit 2. So E3–E4 gets a cross.",
      set: [[46,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 15
    { hint: "Suppose C4–D4 gets a line.\nNow the line comes to the cell at C4 on visit 2 of the room, not on visit 3. So C4–D4 gets a cross.",
      set: [[17,2]] },
    // 16
    { hint: "Suppose D3–D4 gets a line.\nNow the line comes to the cell at D3 on visit 1 of the room, not on visit 3. So D3–D4 gets a cross.",
      set: [[45,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 18
    { hint: "This cell already has two lines.",
      set: [[22,2]] },
    // 19
    { hint: "Suppose C5–C6 gets a line.\nNow the line comes to the cell at C5 on visit 2 of the room, not on visit 3. So C5–C6 gets a cross.",
      set: [[56,2]] },
    // 20
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[21,1],[50,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 22
    { hint: "This cell already has two lines.",
      set: [[55,2]] },
    // 23
    { hint: "Suppose A5–B5 gets a line.\nNow the line comes to the cell at C5 on visit 2 of the room, not on visit 3. So A5–B5 gets a cross.",
      set: [[20,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 26
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[16,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 28
    { hint: "Suppose A4–B4 gets a line.\nNow the line comes to the cell at B4 on visit 1 of the room, not on visit 2. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 31
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[11,2]] },
    // 32
    { hint: "Suppose A3–B3 gets a line.\nNow the line comes to the cell at B4 on visit 1 of the room, not on visit 2. So A3–B3 gets a cross.",
      set: [[10,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 34
    { hint: "This cell already has two lines.",
      set: [[5,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 36
    { hint: "Suppose B1–B2 gets a line.\nNow the line comes to the cell at B4 on visit 1 of the room, not on visit 2. So B1–B2 gets a cross.",
      set: [[31,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 39
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[38,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 41
    { hint: "Suppose C1–C2 gets a line.\nNow the line comes to the cell at D3 on visit 2 of the room, not on visit 3. So C1–C2 gets a cross.",
      set: [[32,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 44
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[39,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 46
    { hint: "Suppose D1–D2 gets a line.\nNow the line comes to the cell at D3 on visit 2 of the room, not on visit 3. So D1–D2 gets a cross.",
      set: [[33,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 48
    { hint: "This cell already has two lines.",
      set: [[34,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 50
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[40,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[9,1]] },
    // 52
    { hint: "This cell already has two lines.",
      set: [[41,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
