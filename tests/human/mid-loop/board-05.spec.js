// Mid-Loop, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mid-loop', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibWlkLWxvb3AiLCJkIjp7Im4iOjgsImMiOiIwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDEwMDEwMDEwMDEwMDAxMDAwMDEwMDAwMDAxMDAxMDAwMDEwMDAwIiwiZSI6IjE1LDE5LDI3LDY2LDc4LDk4In19',
  steps: [
    // 1
    { hint: "The loop passes every dot.",
      set: [[15,1]] },
    // 2
    { hint: "The loop passes every dot.",
      set: [[19,1]] },
    // 3
    { hint: "The loop passes every dot.",
      set: [[27,1]] },
    // 4
    { hint: "The loop passes every dot.",
      set: [[66,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[74,2]] },
    // 6
    { hint: "The loop passes every dot.",
      set: [[78,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2],[70,2]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2],[86,2]] },
    // 9
    { hint: "The loop passes every dot.",
      set: [[98,1]] },
    // 10
    { hint: "Suppose A3–B3 gets a line.\nNow the dot between B3 and C3 is not in the middle of its straight line. So A3–B3 gets a cross.",
      set: [[14,2]] },
    // 11
    { hint: "Suppose E3–F3 gets a line.\nNow the dot between F3 and G3 is not in the middle of its straight line. So E3–F3 gets a cross.",
      set: [[18,2]] },
    // 12
    { hint: "Suppose E4–F4 gets a line.\nNow the dot in the cell at F4 can not be the middle of a straight line. So E4–F4 gets a cross.",
      set: [[25,2]] },
    // 13
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[77,1],[85,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 15
    { hint: "Suppose A5–B5 gets a line.\nNow the dot in the cell at A5 can not be the middle of a straight line. So A5–B5 gets a cross.",
      set: [[28,2]] },
    // 16
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[80,1],[88,1]] },
    // 17
    { hint: "Suppose G5–H5 gets a line.\nNow the dot in the cell at H5 can not be the middle of a straight line. So G5–H5 gets a cross.",
      set: [[34,2]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[87,1],[95,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 21
    { hint: "Suppose C1–C2 gets a line.\nNow the dot between C2 and C3 is not in the middle of its straight line. So C1–C2 gets a cross.",
      set: [[58,2]] },
    // 22
    { hint: "Suppose C4–C5 gets a line.\nNow the dot in the cell at C4 can not be the middle of a straight line. So C4–C5 gets a cross.",
      set: [[82,2]] },
    // 23
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[22,1],[23,1]] },
    // 24
    { hint: "Suppose F5–F6 gets a line.\nNow the dot in the cell at F4 can not be the middle of a straight line. So F5–F6 gets a cross.",
      set: [[93,2]] },
    // 25
    { hint: "Suppose H6–H7 gets a line.\nNow the dot in the cell at H5 can not be the middle of a straight line. So H6–H7 gets a cross.",
      set: [[103,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 27
    { hint: "Suppose D7–D8 gets a line.\nNow the dot in the cell at D8 can not be the middle of a straight line. So D7–D8 gets a cross.",
      set: [[107,2]] },
    // 28
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[51,1],[52,1]] },
    // 29
    { hint: "Suppose D6–D7 gets a line.\nNow the dot in the cell at D7 can not be the middle of a straight line. So D6–D7 gets a cross.",
      set: [[99,2]] },
    // 30
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[44,1],[45,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2],[106,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 33
    { hint: "Suppose E7–F7 gets a line.\nNow the dot in the cell at D7 can not be the middle of a straight line. So E7–F7 gets a cross.",
      set: [[46,2]] },
    // 34
    { hint: "Suppose E8–F8 gets a cross.\nNow the dot in the cell at D8 can not be the middle of a straight line. So E8–F8 gets a line.",
      set: [[53,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 37
    { hint: "Suppose D6–E6 gets a line.\nNow the dot in the cell at E6 can not be the middle of a straight line. So D6–E6 gets a cross.",
      set: [[38,2]] },
    // 38
    { hint: "Suppose E6–F6 gets a line.\nNow the dot in the cell at E6 can not be the middle of a straight line. So E6–F6 gets a cross.",
      set: [[39,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 40
    { hint: "Suppose E4–E5 gets a line.\nNow the dot in the cell at E6 can not be the middle of a straight line. So E4–E5 gets a cross.",
      set: [[84,2]] },
    // 41
    { hint: "Suppose C5–C6 gets a line.\nNow the dot between C6 and C7 is not in the middle of its straight line. So C5–C6 gets a cross.",
      set: [[90,2]] },
    // 42
    { hint: "Suppose F5–G5 gets a line.\nThen G5–G6 gets a line: the line must go on, and this is its only way out.\nNow the loop closes too early. So F5–G5 gets a cross.",
      set: [[33,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 46
    { hint: "Suppose C5–D5 gets a line.\nNow the dot in the cell at D5 can not be the middle of a straight line. So C5–D5 gets a cross.",
      set: [[30,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 48
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[83,1],[91,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2],[75,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 53
    { hint: "Suppose A4–B4 gets a line.\nNow the dot in the cell at C4 can not be the middle of a straight line. So A4–B4 gets a cross.",
      set: [[21,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 56
    { hint: "Suppose A6–B6 gets a line.\nNow the dot in the cell at A5 can not be the middle of a straight line. So A6–B6 gets a cross.",
      set: [[35,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 58
    { hint: "Suppose A7–B7 gets a line.\nNow the dot in the cell at A5 can not be the middle of a straight line. So A7–B7 gets a cross.",
      set: [[42,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[97,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 67
    { hint: "Suppose F8–G8 gets a cross.\nNow the dot in the cell at D8 can not be the middle of a straight line. So F8–G8 gets a line.",
      set: [[54,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 69
    { hint: "Suppose G8–H8 gets a line.\nNow the dot in the cell at D8 can not be the middle of a straight line. So G8–H8 gets a cross.",
      set: [[55,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 72
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 73
    { hint: "Suppose F7–G7 gets a line.\nNow the dot in the cell at G7 can not be the middle of a straight line. So F7–G7 gets a cross.",
      set: [[47,2]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[101,2]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 77
    { hint: "Suppose A1–A2 gets a line.\nNow the dot in the cell at A5 can not be the middle of a straight line. So A1–A2 gets a cross.",
      set: [[56,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 80
    { hint: "Suppose B2–C2 gets a cross.\nNow the dot in the cell at B2 can not be the middle of a straight line. So B2–C2 gets a line.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
