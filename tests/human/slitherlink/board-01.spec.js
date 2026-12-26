// Slitherlink, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjUsImMiOjUsImciOiIuMS4xMjIwLi4uLjIuLjEyLi4uLi4yMC4wIiwicyI6IjExMTExMDAwMDAxMDExMTEwMDAwMDEwMDAxMDAwMDEwMDAwMTEwMDAwMTAxMTAwMDEwMTAwMDExMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The 0 at B2 already has 0 lines.",
      set: [[6,2],[11,2],[37,2],[38,2]] },
    // 2
    { hint: "The 0 at C5 already has 0 lines.",
      set: [[22,2],[27,2],[56,2],[57,2]] },
    // 3
    { hint: "The 0 at E5 already has 0 lines.",
      set: [[24,2],[29,2],[58,2],[59,2]] },
    // 4
    { hint: "Only one side of the top-right corner of E5 is open, so no line can pass it.",
      set: [[53,2]] },
    // 5
    { hint: "Only one side of the bottom-left corner of C5 is open, so no line can pass it.",
      set: [[26,2]] },
    // 6
    { hint: "The 2 at B5 needs 2 lines, and only these sides are left.",
      set: [[21,1],[55,1]] },
    // 7
    { hint: "Two lines already meet at the top-left corner of B5.",
      set: [[20,2],[49,2]] },
    // 8
    { hint: "The 2 at A4 needs 2 lines, and only these sides are left.",
      set: [[15,1],[48,1]] },
    // 9
    { hint: "Two lines already meet at the top-left corner of A4.",
      set: [[42,2]] },
    // 10
    { hint: "The line at the top-left corner of A5 must go on, and only one way is open.",
      set: [[54,1]] },
    // 11
    { hint: "The line at the top-left corner of C5 must go on, and only one way is open.",
      set: [[50,1]] },
    // 12
    { hint: "The line at the bottom-left corner of A5 must go on, and only one way is open.",
      set: [[25,1]] },
    // 13
    { hint: "Only one side of the bottom-left corner of D5 is open, so no line can pass it.",
      set: [[28,2]] },
    // 14
    { hint: "Suppose the top of A3 is a cross.\nThen the left of A2 is a cross, since only one side of the top-left corner of A3 is open, so no line can pass it.\nNow the 2 at A2 can not get 2 lines. So the top of A3 is a line.",
      set: [[10,1]] },
    // 15
    { hint: "The line at the top-left corner of A3 must go on, and only one way is open.",
      set: [[36,1]] },
    // 16
    { hint: "The 2 at A2 already has 2 lines.",
      set: [[5,2]] },
    // 17
    { hint: "The line at the top-left corner of A2 must go on, and only one way is open.",
      set: [[30,1]] },
    // 18
    { hint: "The line at the top-left corner of A1 must go on, and only one way is open.",
      set: [[0,1]] },
    // 19
    { hint: "Only one side of the top-left corner of B2 is open, so no line can pass it.",
      set: [[31,2]] },
    // 20
    { hint: "The line at the top-left corner of B1 must go on, and only one way is open.",
      set: [[1,1]] },
    // 21
    { hint: "The 1 at B1 already has 1 line.",
      set: [[32,2]] },
    // 22
    { hint: "The line at the top-left corner of C1 must go on, and only one way is open.",
      set: [[2,1]] },
    // 23
    { hint: "Only one side of the top-left corner of C2 is open, so no line can pass it.",
      set: [[7,2]] },
    // 24
    { hint: "The line at the top-left corner of B3 must go on, and only one way is open.",
      set: [[43,1]] },
    // 25
    { hint: "Two lines already meet at the top-left corner of B4.",
      set: [[16,2]] },
    // 26
    { hint: "The 2 at B3 needs 2 lines, and only these sides are left.",
      set: [[44,1]] },
    // 27
    { hint: "The line at the top-left corner of C3 must go on, and only one way is open.",
      set: [[12,1]] },
    // 28
    { hint: "Two lines already meet at the top-left corner of C4.",
      set: [[17,2]] },
    // 29
    { hint: "Suppose the top of D2 is a line.\nThen the top of D1, the left of D1 and the left of E1 are crosses, since the 1 at D1 already has 1 line.\nNow the line at the top-left corner of D1 has nowhere to go. So the top of D2 is a cross.",
      set: [[8,2]] },
    // 30
    { hint: "Suppose the top of E4 is a line.\nThen the right of E3 is a line, since the line at the top-right corner of E4 must go on, and only one way is open.\nNow the 1 at E3 can not get 1 line. So the top of E4 is a cross.",
      set: [[19,2]] },
    // 31
    { hint: "Only one side of the top-right corner of E4 is open, so no line can pass it.",
      set: [[47,2]] },
    // 32
    { hint: "Suppose the left of E1 is a line.\nThen the top of D1 and the left of D1 are crosses, since the 1 at D1 already has 1 line.\nNow the line at the top-left corner of D1 has nowhere to go. So the left of E1 is a cross.",
      set: [[34,2]] },
    // 33
    { hint: "Suppose the right of E1 is a cross.\nThen the top of E1 is a cross, since only one side of the top-right corner of E1 is open, so no line can pass it.\nNow the 2 at E1 can not get 2 lines. So the right of E1 is a line.",
      set: [[35,1]] },
    // 34
    { hint: "The line at the top-right corner of E1 must go on, and only one way is open.",
      set: [[4,1]] },
    // 35
    { hint: "The 2 at E1 already has 2 lines.",
      set: [[9,2]] },
    // 36
    { hint: "The line at the top-left corner of E1 must go on, and only one way is open.",
      set: [[3,1]] },
    // 37
    { hint: "The 1 at D1 already has 1 line.",
      set: [[33,2]] },
    // 38
    { hint: "Only one side of the top-left corner of D2 is open, so no line can pass it.",
      set: [[39,2]] },
    // 39
    { hint: "Only one side of the top-left corner of E2 is open, so no line can pass it.",
      set: [[40,2]] },
    // 40
    { hint: "The line at the top-right corner of E2 must go on, and only one way is open.",
      set: [[41,1]] },
    // 41
    { hint: "The line at the top-right corner of E3 must go on, and only one way is open.",
      set: [[14,1]] },
    // 42
    { hint: "The 1 at E3 already has 1 line.",
      set: [[46,2]] },
    // 43
    { hint: "The line at the top-left corner of E3 must go on, and only one way is open.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
