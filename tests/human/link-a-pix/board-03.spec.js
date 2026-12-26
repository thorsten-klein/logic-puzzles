// Link-a-Pix, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('link-a-pix', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibGluay1hLXBpeCIsImQiOnsibiI6NywiZyI6IjExMy4zLjUzLjM1Li4xMTMyMjMuMzMuNC4uNTMxMS4uMjMuNjQuNTIzMS4uLi42LjMifX0',
  steps: [
    // 1
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[0,2],[42,2]] },
    // 2
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[1,2],[43,2]] },
    // 3
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[11,2],[48,2],[55,2]] },
    // 4
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[5,1]] },
    // 5
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[12,2],[49,2],[56,2]] },
    // 6
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[6,1]] },
    // 7
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[24,2],[63,2],[70,2]] },
    // 8
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[18,1]] },
    // 9
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[25,2],[64,2],[71,2]] },
    // 10
    { hint: "A 1 is a path on its own; no line touches it.",
      set: [[35,2],[76,2],[83,2]] },
    // 11
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[41,1]] },
    // 12
    { hint: "A line here would join two different numbers.",
      set: [[4,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 14
    { hint: "A line here would join two different numbers.",
      set: [[8,2]] },
    // 15
    { hint: "A line here would join two different numbers.",
      set: [[13,2]] },
    // 16
    { hint: "A line here would join two different numbers.",
      set: [[15,2]] },
    // 17
    { hint: "A line here would join two different numbers.",
      set: [[19,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 19
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[50,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 21
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[44,2],[51,2]] },
    // 22
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[2,1]] },
    // 23
    { hint: "A line here would join two different numbers.",
      set: [[23,2]] },
    // 24
    { hint: "A line here would join two different numbers.",
      set: [[28,2]] },
    // 25
    { hint: "A line here would join two different numbers.",
      set: [[30,2]] },
    // 26
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[77,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 28
    { hint: "A line here would join two different numbers.",
      set: [[33,2]] },
    // 29
    { hint: "A line here would join two different numbers.",
      set: [[34,2]] },
    // 30
    { hint: "A line here would join two different numbers.",
      set: [[40,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 32
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[75,2]] },
    // 33
    { hint: "A line here would join two different numbers.",
      set: [[45,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 35
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[46,2]] },
    // 36
    { hint: "A line here would join two different numbers.",
      set: [[52,2]] },
    // 37
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[9,1]] },
    // 38
    { hint: "A line here would join two different numbers.",
      set: [[53,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 40
    { hint: "This cell already has two lines.",
      set: [[54,2]] },
    // 41
    { hint: "A line here would join two different numbers.",
      set: [[58,2]] },
    // 42
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[14,1]] },
    // 43
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[59,2]] },
    // 44
    { hint: "A line here would join two different numbers.",
      set: [[68,2]] },
    // 45
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[29,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 47
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[62,2]] },
    // 48
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[17,1]] },
    // 49
    { hint: "A line here would join two different numbers.",
      set: [[61,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 51
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[60,2]] },
    // 52
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[22,1]] },
    // 53
    { hint: "A line here would join two different numbers.",
      set: [[67,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 55
    { hint: "A line here would join two different numbers.",
      set: [[20,2]] },
    // 56
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[65,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 58
    { hint: "A line here would join two different numbers.",
      set: [[26,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 60
    { hint: "A line here would join two different numbers.",
      set: [[27,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 62
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[74,1]] },
    // 63
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[32,2],[80,2]] },
    // 64
    { hint: "An end cell has exactly one line, and it has it.",
      set: [[81,2]] },
    // 65
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[39,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 67
    { hint: "A line here would join two different numbers.",
      set: [[78,2]] },
    // 68
    { hint: "An end cell needs one line, and only this side is open.",
      set: [[31,1]] },
    // 69
    { hint: "This cell already has two lines.",
      set: [[79,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
