// Haisu, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('haisu', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiaGFpc3UiLCJkIjp7Im4iOjYsInMiOjIyLCJ0IjoyOCwiZyI6IjA2MDYwNjAyMDAwMDA2MDYwNjAyMDAwMDA2MDYwNjAyMDIwMDAxMDQwNDAyMDIwMjAxMDMwNDA1MDUwNTAxMDMwNDA1MDUwNSIsImMiOiItMSwtMSwtMSwtMSwtMSwtMSwtMSIsImUiOiIwMDAwMDAwMDAwMDAwMDIzMDAwMDIzMDUwMDAwMjAwMDAwMDAifX0',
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
    { hint: "Suppose D4–E4 gets a line.\nNow the line comes to the cell at D4 on visit 1 of the room, not on visit 3. So D4–E4 gets a cross.",
      set: [[18,2]] },
    // 6
    { hint: "Suppose E4–F4 gets a line.\nNow the line comes to the cell at F4 on visit 1 of the room, not on visit 5. So E4–F4 gets a cross.",
      set: [[19,2]] },
    // 7
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[47,1],[53,1]] },
    // 8
    { hint: "This cell already has two lines.",
      set: [[24,2]] },
    // 9
    { hint: "Suppose E4–E5 gets a line.\nNow the line comes to the cell at E5 on visit 1 of the room, not on visit 2. So E4–E5 gets a cross.",
      set: [[52,2]] },
    // 10
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[46,1]] },
    // 11
    { hint: "Suppose D3–E3 gets a line.\nNow the line comes to the cell at D3 on visit 1 of the room, not on visit 3. So D3–E3 gets a cross.",
      set: [[13,2]] },
    // 12
    { hint: "Suppose E3–F3 gets a line.\nNow the line comes to the cell at F4 on visit 2 of the room, not on visit 5. So E3–F3 gets a cross.",
      set: [[14,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 15
    { hint: "This cell already has two lines.",
      set: [[9,2]] },
    // 16
    { hint: "Suppose E1–E2 gets a line.\nNow the line comes to the cell at F4 on visit 2 of the room, not on visit 5. So E1–E2 gets a cross.",
      set: [[34,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 19
    { hint: "Suppose D1–D2 gets a line.\nNow the line comes to the cell at F4 on visit 3 of the room, not on visit 5. So D1–D2 gets a cross.",
      set: [[33,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 21
    { hint: "Suppose D2–D3 gets a line.\nNow the line comes to the cell at D3 on visit 2 of the room, not on visit 3. So D2–D3 gets a cross.",
      set: [[39,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 23
    { hint: "Every cell is used, and this cell has only these two sides open.",
      set: [[12,1],[45,1]] },
    // 24
    { hint: "Suppose C1–C2 gets a line.\nNow the line comes to the cell at F4 on visit 4 of the room, not on visit 5. So C1–C2 gets a cross.",
      set: [[32,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 26
    { hint: "This cell already has two lines.",
      set: [[31,2]] },
    // 27
    { hint: "Suppose C2–C3 gets a line.\nNow the line comes to the cell at C3 on visit 1 of the room, not on visit 2. So C2–C3 gets a cross.",
      set: [[38,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 29
    { hint: "Suppose A2–B2 gets a line.\nNow the line comes to the cell at F4 on visit 4 of the room, not on visit 5. So A2–B2 gets a cross.",
      set: [[5,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 32
    { hint: "Suppose A3–B3 gets a line.\nNow the line comes to the cell at F4 on visit 4 of the room, not on visit 5. So A3–B3 gets a cross.",
      set: [[10,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 34
    { hint: "Suppose B3–C3 gets a line.\nNow the line comes to the cell at C3 on visit 1 of the room, not on visit 2. So B3–C3 gets a cross.",
      set: [[11,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 37
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[17,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 39
    { hint: "Suppose A4–B4 gets a line.\nNow the line comes to the cell at F4 on visit 4 of the room, not on visit 5. So A4–B4 gets a cross.",
      set: [[15,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 41
    { hint: "This cell already has two lines.",
      set: [[20,2]] },
    // 42
    { hint: "Suppose B4–C4 gets a line.\nNow the line comes to the cell at C4 on visit 1 of the room, not on visit 2. So B4–C4 gets a cross.",
      set: [[16,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 45
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[22,2]] },
    // 46
    { hint: "Suppose B5–B6 gets a line.\nNow the line comes to the cell at F4 on visit 4 of the room, not on visit 5. So B5–B6 gets a cross.",
      set: [[55,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 48
    { hint: "This cell already has two lines.",
      set: [[56,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 51
    { hint: "A line here would close a loop. Lines run from end to end.",
      set: [[28,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 53
    { hint: "This cell already has two lines.",
      set: [[23,2]] },
    // 54
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
