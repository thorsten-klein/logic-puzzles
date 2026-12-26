// Slitherlink, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjYsImMiOjYsImciOiIuMTEuMzMuMS4uLi4uLjEuMS4xLjMuMi4uLi4zMTAxMC4uLi4iLCJzIjoiMTExMTAxMTAwMDEwMTAwMDAwMDAxMDExMDEwMDAwMTAwMTAwMDAwMDAwMTAwMDExMTAxMDAwMDExMDAwMDAxMTAxMTEwMDExMDExMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The 0 at F5 already has 0 lines.",
      set: [[29,2],[35,2],[75,2],[76,2]] },
    // 2
    { hint: "The 0 at B6 already has 0 lines.",
      set: [[31,2],[37,2],[78,2],[79,2]] },
    // 3
    { hint: "Only one side of the top-right corner of F5 is open, so no line can pass it.",
      set: [[69,2]] },
    // 4
    { hint: "Only one side of the top-right corner of F6 is open, so no line can pass it.",
      set: [[83,2]] },
    // 5
    { hint: "Only one side of the bottom-left corner of B6 is open, so no line can pass it.",
      set: [[36,2]] },
    // 6
    { hint: "Only one side of the bottom-left corner of A6 is open, so no line can pass it.",
      set: [[77,2]] },
    // 7
    { hint: "The 1 at A6 needs 1 line, and only these sides are left.",
      set: [[30,1]] },
    // 8
    { hint: "The line at the top-left corner of A6 must go on, and only one way is open.",
      set: [[70,1]] },
    // 9
    { hint: "The line at the top-left corner of B6 must go on, and only one way is open.",
      set: [[71,1]] },
    // 10
    { hint: "Only one side of the bottom-left corner of C6 is open, so no line can pass it.",
      set: [[38,2]] },
    // 11
    { hint: "Only one side of the bottom-right corner of F6 is open, so no line can pass it.",
      set: [[41,2]] },
    // 12
    { hint: "Suppose the top of F1 is a cross.\nThen the right of F1 is a cross, since only one side of the top-right corner of F1 is open, so no line can pass it.\nNow the 3 at F1 can not get 3 lines. So the top of F1 is a line.",
      set: [[5,1]] },
    // 13
    { hint: "The line at the top-right corner of F1 must go on, and only one way is open.",
      set: [[48,1]] },
    // 14
    { hint: "A line here would close a small loop, but other lines are left.",
      set: [[24,2]] },
    // 15
    { hint: "The line at the top-left corner of A5 must go on, and only one way is open.",
      set: [[63,1]] },
    // 16
    { hint: "The 1 at A4 already has 1 line.",
      set: [[18,2],[64,2]] },
    // 17
    { hint: "The line at the top-left corner of A4 must go on, and only one way is open.",
      set: [[56,1]] },
    // 18
    { hint: "The line at the top-left corner of B5 must go on, and only one way is open.",
      set: [[25,1]] },
    // 19
    { hint: "Suppose the top of E2 is a cross.\nThen the top of E1, the left of E1 and the left of F1 are lines, since the 3 at E1 needs 3 lines, and only these sides are left.\nNow the lines can no longer form one loop. So the top of E2 is a line.",
      set: [[10,1]] },
    // 20
    { hint: "Suppose the top of C4 is a cross.\nThen the top of C5, the left of C4 and the left of D4 are lines, since the 3 at C4 needs 3 lines, and only these sides are left.\nNow three lines meet at the top-left corner of C5. So the top of C4 is a line.",
      set: [[20,1]] },
    // 21
    { hint: "The 1 at C3 already has 1 line.",
      set: [[14,2],[58,2],[59,2]] },
    // 22
    { hint: "Suppose the top of B3 is a line.\nThen the top of B2, the left of B2 and the left of C2 are crosses, since the 1 at B2 already has 1 line.\nNow the line at the top-left corner of C3 has nowhere to go. So the top of B3 is a cross.",
      set: [[13,2]] },
    // 23
    { hint: "Only one side of the top-left corner of C3 is open, so no line can pass it.",
      set: [[51,2]] },
    // 24
    { hint: "Suppose the left of E1 is a cross.\nThen the top of E1 and the left of F1 are lines, since the 3 at E1 needs 3 lines, and only these sides are left.\nNow the lines can no longer form one loop. So the left of E1 is a line.",
      set: [[46,1]] },
    // 25
    { hint: "Two lines already meet at the top-left corner of E2.",
      set: [[9,2],[53,2]] },
    // 26
    { hint: "Suppose the left of F2 is a line.\nThen the top of F2 and the left of F1 are crosses, since two lines already meet at the top-left corner of F2.\nNow the 3 at F1 can not get 3 lines. So the left of F2 is a cross.",
      set: [[54,2]] },
    // 27
    { hint: "Suppose the left of D4 is a cross.\nThen the top of C5 and the left of C4 are lines, since the 3 at C4 needs 3 lines, and only these sides are left.\nNow the lines can no longer form one loop. So the left of D4 is a line.",
      set: [[66,1]] },
    // 28
    { hint: "Two lines already meet at the top-left corner of D4.",
      set: [[21,2]] },
    // 29
    { hint: "Suppose the top of D6 is a cross.\nThen the top of D5, the left of D5 and the left of E5 are lines, since the 3 at D5 needs 3 lines, and only these sides are left.\nNow three lines meet at the top-left corner of D5. So the top of D6 is a line.",
      set: [[33,1]] },
    // 30
    { hint: "Suppose the left of C5 is a line.\nThen the top of C5 and the left of C4 are crosses, since two lines already meet at the top-left corner of C5.\nNow the 3 at C4 can not get 3 lines. So the left of C5 is a cross.",
      set: [[72,2]] },
    // 31
    { hint: "Only one side of the top-left corner of C6 is open, so no line can pass it.",
      set: [[32,2]] },
    // 32
    { hint: "Suppose the left of E5 is a cross.\nThen the top of D5 and the left of D5 are lines, since the 3 at D5 needs 3 lines, and only these sides are left.\nNow three lines meet at the top-left corner of D5. So the left of E5 is a line.",
      set: [[74,1]] },
    // 33
    { hint: "The 1 at E5 already has 1 line.",
      set: [[28,2],[34,2]] },
    // 34
    { hint: "Only one side of the top-left corner of F5 is open, so no line can pass it.",
      set: [[68,2]] },
    // 35
    { hint: "The 2 at E4 needs 2 lines, and only these sides are left.",
      set: [[22,1],[67,1]] },
    // 36
    { hint: "The 1 at E3 already has 1 line.",
      set: [[16,2],[60,2],[61,2]] },
    // 37
    { hint: "Only one side of the top-left corner of E3 is open, so no line can pass it.",
      set: [[15,2]] },
    // 38
    { hint: "Only one side of the top-left corner of D3 is open, so no line can pass it.",
      set: [[52,2]] },
    // 39
    { hint: "Only one side of the top-left corner of F3 is open, so no line can pass it.",
      set: [[17,2]] },
    // 40
    { hint: "The line at the top-left corner of F4 must go on, and only one way is open.",
      set: [[23,1]] },
    // 41
    { hint: "The line at the top-right corner of F4 must go on, and only one way is open.",
      set: [[62,1]] },
    // 42
    { hint: "The line at the top-right corner of F3 must go on, and only one way is open.",
      set: [[55,1]] },
    // 43
    { hint: "Two lines already meet at the top-right corner of F2.",
      set: [[11,2]] },
    // 44
    { hint: "The 3 at F1 needs 3 lines, and only these sides are left.",
      set: [[47,1]] },
    // 45
    { hint: "The 3 at E1 already has 3 lines.",
      set: [[4,2]] },
    // 46
    { hint: "The line at the top-left corner of E1 must go on, and only one way is open.",
      set: [[3,1]] },
    // 47
    { hint: "Two lines already meet at the top-left corner of E5.",
      set: [[27,2]] },
    // 48
    { hint: "The 3 at D5 needs 3 lines, and only these sides are left.",
      set: [[73,1]] },
    // 49
    { hint: "Two lines already meet at the top-left corner of D5.",
      set: [[26,2]] },
    // 50
    { hint: "The 3 at C4 needs 3 lines, and only these sides are left.",
      set: [[65,1]] },
    // 51
    { hint: "Two lines already meet at the top-left corner of C4.",
      set: [[19,2]] },
    // 52
    { hint: "Only one side of the top-left corner of B4 is open, so no line can pass it.",
      set: [[57,2]] },
    // 53
    { hint: "Two lines already meet at the top-left corner of D6.",
      set: [[80,2]] },
    // 54
    { hint: "Two lines already meet at the top-left corner of E6.",
      set: [[81,2]] },
    // 55
    { hint: "Only one side of the top-left corner of F6 is open, so no line can pass it.",
      set: [[82,2]] },
    // 56
    { hint: "Only one side of the bottom-left corner of D6 is open, so no line can pass it.",
      set: [[39,2]] },
    // 57
    { hint: "Only one side of the bottom-left corner of E6 is open, so no line can pass it.",
      set: [[40,2]] },
    // 58
    { hint: "Suppose the top of C2 is a line.\nThen the left of D1 is a line, since the line at the top-left corner of D2 must go on, and only one way is open.\nNow the 1 at C1 can not get 1 line. So the top of C2 is a cross.",
      set: [[8,2]] },
    // 59
    { hint: "Only one side of the top-left corner of D2 is open, so no line can pass it.",
      set: [[45,2]] },
    // 60
    { hint: "The line at the top-left corner of D1 must go on, and only one way is open.",
      set: [[2,1]] },
    // 61
    { hint: "The 1 at C1 already has 1 line.",
      set: [[44,2]] },
    // 62
    { hint: "The line at the top-left corner of C1 must go on, and only one way is open.",
      set: [[1,1]] },
    // 63
    { hint: "The 1 at B1 already has 1 line.",
      set: [[7,2],[43,2]] },
    // 64
    { hint: "The 1 at B2 needs 1 line, and only these sides are left.",
      set: [[50,1]] },
    // 65
    { hint: "The line at the top-left corner of B1 must go on, and only one way is open.",
      set: [[0,1]] },
    // 66
    { hint: "The line at the top-left corner of A1 must go on, and only one way is open.",
      set: [[42,1]] },
    // 67
    { hint: "The line at the top-left corner of B2 must go on, and only one way is open.",
      set: [[6,1]] },
    // 68
    { hint: "Two lines already meet at the top-left corner of A2.",
      set: [[49,2]] },
    // 69
    { hint: "The line at the top-left corner of A3 must go on, and only one way is open.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
