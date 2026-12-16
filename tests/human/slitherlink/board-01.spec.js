// Slitherlink, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uMDEwMTIxMTAuLi4uLi4uMDEuMi4uIiwicyI6IjExMDAwMDAxMTAwMDAwMDAwMDEwMTEwMTAwMDExMDEwMTAwMDEwMDAxMDEwMDAxMDEwMDEwMDAwMTAxMCJ9fQ',
  steps: [
    // 1
    { hint: "The 0 at E1 already has 0 lines.",
      set: [[4,2],[9,2],[34,2],[35,2]] },
    // 2
    { hint: "The 0 at B2 already has 0 lines.",
      set: [[6,2],[11,2],[37,2],[38,2]] },
    // 3
    { hint: "The 0 at B3 already has 0 lines.",
      set: [[16,2],[43,2],[44,2]] },
    // 4
    { hint: "The 0 at E4 already has 0 lines.",
      set: [[19,2],[24,2],[52,2],[53,2]] },
    // 5
    { hint: "Only one side of the top-left corner of E1 is open, so no line can pass it.",
      set: [[3,2]] },
    // 6
    { hint: "Only one side of the top-right corner of E2 is open, so no line can pass it.",
      set: [[41,2]] },
    // 7
    { hint: "Only one side of the top-left corner of B3 is open, so no line can pass it.",
      set: [[10,2]] },
    // 8
    { hint: "Only one side of the top-left corner of C3 is open, so no line can pass it.",
      set: [[12,2]] },
    // 9
    { hint: "Only one side of the top-right corner of E4 is open, so no line can pass it.",
      set: [[47,2]] },
    // 10
    { hint: "Only one side of the top-right corner of E3 is open, so no line can pass it.",
      set: [[14,2]] },
    // 11
    { hint: "The 1 at E2 needs 1 line, and only these sides are left.",
      set: [[40,1]] },
    // 12
    { hint: "The line at the top-left corner of E2 must go on, and only one way is open.",
      set: [[8,1]] },
    // 13
    { hint: "The 2 at D2 already has 2 lines.",
      set: [[13,2],[39,2]] },
    // 14
    { hint: "The 1 at C2 needs 1 line, and only these sides are left.",
      set: [[7,1]] },
    // 15
    { hint: "The line at the top-left corner of C2 must go on, and only one way is open.",
      set: [[32,1]] },
    // 16
    { hint: "Two lines already meet at the top-left corner of D2.",
      set: [[33,2]] },
    // 17
    { hint: "Only one side of the top-left corner of D1 is open, so no line can pass it.",
      set: [[2,2]] },
    // 18
    { hint: "The line at the top-left corner of C1 must go on, and only one way is open.",
      set: [[1,1]] },
    // 19
    { hint: "Only one side of the top-left corner of D3 is open, so no line can pass it.",
      set: [[45,2]] },
    // 20
    { hint: "The line at the top-left corner of E3 must go on, and only one way is open.",
      set: [[46,1]] },
    // 21
    { hint: "The line at the top-left corner of E4 must go on, and only one way is open.",
      set: [[18,1]] },
    // 22
    { hint: "Only one side of the top-right corner of E5 is open, so no line can pass it.",
      set: [[59,2]] },
    // 23
    { hint: "Only one side of the bottom-right corner of E5 is open, so no line can pass it.",
      set: [[29,2]] },
    // 24
    { hint: "Suppose the top of A1 is a cross.\nThen the left of A1 is a cross, since only one side of the top-left corner of A1 is open, so no line can pass it.\nThen the left of B1 is a line, since the line at the top-left corner of B1 must go on, and only one way is open.\nThen the top of A2 is a line, since the line at the top-left corner of B2 must go on, and only one way is open.\nThen the left of A2 is a cross, since the 1 at A2 already has 1 line.\nNow the line at the top-left corner of A2 has nowhere to go.\nThat is not possible, so the top of A1 must be a line.",
      set: [[0,1]] },
    // 25
    { hint: "The line at the top-left corner of A1 must go on, and only one way is open.",
      set: [[30,1]] },
    // 26
    { hint: "Two lines already meet at the top-left corner of B1.",
      set: [[31,2]] },
    // 27
    { hint: "Only one side of the top-left corner of B2 is open, so no line can pass it.",
      set: [[5,2]] },
    // 28
    { hint: "The 1 at A2 needs 1 line, and only these sides are left.",
      set: [[36,1]] },
    // 29
    { hint: "The line at the top-left corner of A3 must go on, and only one way is open.",
      set: [[42,1]] },
    // 30
    { hint: "The 1 at A3 already has 1 line.",
      set: [[15,2]] },
    // 31
    { hint: "The line at the top-left corner of A4 must go on, and only one way is open.",
      set: [[48,1]] },
    // 32
    { hint: "Only one side of the top-left corner of B4 is open, so no line can pass it.",
      set: [[49,2]] },
    // 33
    { hint: "Suppose the top of A5 is a cross.\nThen the left of A5 is a line, since the line at the top-left corner of A5 must go on, and only one way is open.\nThen the bottom of A5 and the left of B5 are crosses, since the 1 at A5 already has 1 line.\nThen the top of B5 is a cross, since only one side of the top-left corner of B5 is open, so no line can pass it.\nNow the line at the bottom-left corner of A5 has nowhere to go.\nThat is not possible, so the top of A5 must be a line.",
      set: [[20,1]] },
    // 34
    { hint: "The 1 at A5 already has 1 line.",
      set: [[25,2],[54,2],[55,2]] },
    // 35
    { hint: "The line at the top-left corner of B5 must go on, and only one way is open.",
      set: [[21,1]] },
    // 36
    { hint: "Only one side of the bottom-left corner of B5 is open, so no line can pass it.",
      set: [[26,2]] },
    // 37
    { hint: "Suppose the top of C4 is a line.\nThen the left of C4 is a line, since the line at the top-left corner of C4 must go on, and only one way is open.\nThen the left of D4 is a cross, since two lines already meet at the top-left corner of D4.\nThen the top of C5 and the left of C5 are crosses, since two lines already meet at the top-left corner of C5.\nThen the bottom of C5 and the left of D5 are lines, since the 2 at C5 needs 2 lines, and only these sides are left.\nThen the top of D5 is a line, since the line at the top-left corner of D5 must go on, and only one way is open.\nThen the left of E5 is a line, since the line at the top-left corner of E5 must go on, and only one way is open.\nNow the line at the bottom-left corner of C5 has nowhere to go.\nThat is not possible, so the top of C4 must be a cross.",
      set: [[17,2]] },
    // 38
    { hint: "Only one side of the top-left corner of C4 is open, so no line can pass it.",
      set: [[50,2]] },
    // 39
    { hint: "The line at the top-left corner of D4 must go on, and only one way is open.",
      set: [[51,1]] },
    // 40
    { hint: "Suppose the bottom of C5 is a cross.\nThen the left of C5 is a cross, since only one side of the bottom-left corner of C5 is open, so no line can pass it.\nThen the top of C5 and the left of D5 are lines, since the 2 at C5 needs 2 lines, and only these sides are left.\nNow three lines meet at the top-left corner of D5.\nThat is not possible, so the bottom of C5 must be a line.",
      set: [[27,1]] },
    // 41
    { hint: "The line at the bottom-left corner of C5 must go on, and only one way is open.",
      set: [[56,1]] },
    // 42
    { hint: "The 2 at C5 already has 2 lines.",
      set: [[22,2],[57,2]] },
    // 43
    { hint: "The line at the top-left corner of D5 must go on, and only one way is open.",
      set: [[23,1]] },
    // 44
    { hint: "The line at the top-left corner of E5 must go on, and only one way is open.",
      set: [[58,1]] },
    // 45
    { hint: "The line at the bottom-left corner of D5 must go on, and only one way is open.",
      set: [[28,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
