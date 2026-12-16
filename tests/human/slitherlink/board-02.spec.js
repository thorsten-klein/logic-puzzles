// Slitherlink, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjYsImMiOjYsImciOiIwLjAuLjAxMTExLjAyMTEyMTAuMDAuLi4uLi4uMTMyMS4xMi4iLCJzIjoiMDAwMDAwMDAwMDAwMTExMTAwMDAwMDAwMDAwMDExMDAwMDAxMTExMTEwMDAwMDAwMDAwMDAwMDAxMDAwMTAwMTAwMDEwMDEwMDAwMDExMDAwMDEwIn19',
  steps: [
    // 1
    { hint: "The 0 at A1 already has 0 lines.",
      set: [[0,2],[6,2],[42,2],[43,2]] },
    // 2
    { hint: "The 0 at C1 already has 0 lines.",
      set: [[2,2],[8,2],[44,2],[45,2]] },
    // 3
    { hint: "The 0 at F1 already has 0 lines.",
      set: [[5,2],[11,2],[47,2],[48,2]] },
    // 4
    { hint: "The 0 at F2 already has 0 lines.",
      set: [[17,2],[54,2],[55,2]] },
    // 5
    { hint: "The 0 at F3 already has 0 lines.",
      set: [[23,2],[61,2],[62,2]] },
    // 6
    { hint: "The 0 at B4 already has 0 lines.",
      set: [[19,2],[25,2],[64,2],[65,2]] },
    // 7
    { hint: "The 0 at C4 already has 0 lines.",
      set: [[20,2],[26,2],[66,2]] },
    // 8
    { hint: "Only one side of the top-left corner of B1 is open, so no line can pass it.",
      set: [[1,2]] },
    // 9
    { hint: "Only one side of the top-left corner of D1 is open, so no line can pass it.",
      set: [[3,2]] },
    // 10
    { hint: "Only one side of the top-left corner of F1 is open, so no line can pass it.",
      set: [[4,2]] },
    // 11
    { hint: "Only one side of the top-left corner of E1 is open, so no line can pass it.",
      set: [[46,2]] },
    // 12
    { hint: "Only one side of the top-left corner of A2 is open, so no line can pass it.",
      set: [[49,2]] },
    // 13
    { hint: "Only one side of the top-left corner of F2 is open, so no line can pass it.",
      set: [[10,2]] },
    // 14
    { hint: "Only one side of the top-left corner of F3 is open, so no line can pass it.",
      set: [[16,2]] },
    // 15
    { hint: "Only one side of the top-left corner of C4 is open, so no line can pass it.",
      set: [[58,2]] },
    // 16
    { hint: "Only one side of the top-right corner of F4 is open, so no line can pass it.",
      set: [[69,2]] },
    // 17
    { hint: "Only one side of the top-left corner of C5 is open, so no line can pass it.",
      set: [[72,2]] },
    // 18
    { hint: "Suppose the top of D2 is a line.\nThen the top of D3, the left of D2 and the left of E2 are crosses, since the 1 at D2 already has 1 line.\nNow the line at the top-left corner of D2 has nowhere to go.\nThat is not possible, so the top of D2 must be a cross.",
      set: [[9,2]] },
    // 19
    { hint: "Only one side of the top-left corner of D2 is open, so no line can pass it.",
      set: [[52,2]] },
    // 20
    { hint: "Only one side of the top-left corner of E2 is open, so no line can pass it.",
      set: [[53,2]] },
    // 21
    { hint: "The 1 at D2 needs 1 line, and only these sides are left.",
      set: [[15,1]] },
    // 22
    { hint: "The line at the top-left corner of E3 must go on, and only one way is open.",
      set: [[60,1]] },
    // 23
    { hint: "The 2 at D3 already has 2 lines.",
      set: [[21,2],[59,2]] },
    // 24
    { hint: "The 1 at C3 needs 1 line, and only these sides are left.",
      set: [[14,1]] },
    // 25
    { hint: "The 1 at C2 already has 1 line.",
      set: [[51,2]] },
    // 26
    { hint: "The 1 at E3 already has 1 line.",
      set: [[22,2]] },
    // 27
    { hint: "Only one side of the top-left corner of C2 is open, so no line can pass it.",
      set: [[7,2]] },
    // 28
    { hint: "Only one side of the top-left corner of B2 is open, so no line can pass it.",
      set: [[50,2]] },
    // 29
    { hint: "The 1 at A2 needs 1 line, and only these sides are left.",
      set: [[12,1]] },
    // 30
    { hint: "The 1 at B2 needs 1 line, and only these sides are left.",
      set: [[13,1]] },
    // 31
    { hint: "The 1 at B3 already has 1 line.",
      set: [[57,2]] },
    // 32
    { hint: "The line at the top-left corner of A3 must go on, and only one way is open.",
      set: [[56,1]] },
    // 33
    { hint: "The 2 at A3 already has 2 lines.",
      set: [[18,2]] },
    // 34
    { hint: "The line at the top-left corner of A4 must go on, and only one way is open.",
      set: [[63,1]] },
    // 35
    { hint: "The line at the top-left corner of E4 must go on, and only one way is open.",
      set: [[67,1]] },
    // 36
    { hint: "Only one side of the top-left corner of F4 is open, so no line can pass it.",
      set: [[68,2]] },
    // 37
    { hint: "Suppose the top of F5 is a cross.\nThen the top of F6, the left of F5 and the right of F5 are lines, since the 3 at F5 needs 3 lines, and only these sides are left.\nThen the top of E5, the top of E6 and the left of E5 are crosses, since the 1 at E5 already has 1 line.\nThen the top of D5 is a line, since the line at the top-left corner of E5 must go on, and only one way is open.\nThen the left of D5 is a line, since the line at the top-left corner of D5 must go on, and only one way is open.\nNow the line at the top-left corner of F5 has nowhere to go.\nThat is not possible, so the top of F5 must be a line.",
      set: [[29,1]] },
    // 38
    { hint: "The line at the top-right corner of F5 must go on, and only one way is open.",
      set: [[76,1]] },
    // 39
    { hint: "Suppose the top of E6 is a line.\nThen the top of E5, the left of E5 and the left of F5 are crosses, since the 1 at E5 already has 1 line.\nThen the top of F6 is a line, since the 3 at F5 needs 3 lines, and only these sides are left.\nThen the top of D5 is a line, since the line at the top-left corner of E5 must go on, and only one way is open.\nThen the left of D5 is a line, since the line at the top-left corner of D5 must go on, and only one way is open.\nNow the line at the top-left corner of F5 has nowhere to go.\nThat is not possible, so the top of E6 must be a cross.",
      set: [[34,2]] },
    // 40
    { hint: "Suppose the left of E5 is a line.\nThen the top of E5 and the left of F5 are crosses, since the 1 at E5 already has 1 line.\nThen the top of F6 is a line, since the 3 at F5 needs 3 lines, and only these sides are left.\nThen the top of D5 is a cross, since two lines already meet at the top-left corner of E5.\nThen the left of D5 is a cross, since only one side of the top-left corner of D5 is open, so no line can pass it.\nNow the line at the top-left corner of F5 has nowhere to go.\nThat is not possible, so the left of E5 must be a cross.",
      set: [[74,2]] },
    // 41
    { hint: "Suppose the left of E6 is a line.\nThen the top of D6, the bottom of D6 and the left of D6 are crosses, since the 1 at D6 already has 1 line.\nNow the line at the top-left corner of E6 has nowhere to go.\nThat is not possible, so the left of E6 must be a cross.",
      set: [[81,2]] },
    // 42
    { hint: "The 2 at E6 needs 2 lines, and only these sides are left.",
      set: [[40,1],[82,1]] },
    // 43
    { hint: "Only one side of the top-left corner of E6 is open, so no line can pass it.",
      set: [[33,2]] },
    // 44
    { hint: "The line at the bottom-left corner of E6 must go on, and only one way is open.",
      set: [[39,1]] },
    // 45
    { hint: "The 1 at D6 already has 1 line.",
      set: [[80,2]] },
    // 46
    { hint: "The line at the bottom-left corner of D6 must go on, and only one way is open.",
      set: [[38,1]] },
    // 47
    { hint: "Two lines already meet at the bottom-left corner of F6.",
      set: [[41,2]] },
    // 48
    { hint: "Only one side of the bottom-right corner of F6 is open, so no line can pass it.",
      set: [[83,2]] },
    // 49
    { hint: "The line at the top-right corner of F6 must go on, and only one way is open.",
      set: [[35,1]] },
    // 50
    { hint: "The 3 at F5 already has 3 lines.",
      set: [[75,2]] },
    // 51
    { hint: "The 1 at E5 needs 1 line, and only these sides are left.",
      set: [[28,1]] },
    // 52
    { hint: "Two lines already meet at the top-left corner of E5.",
      set: [[27,2]] },
    // 53
    { hint: "Only one side of the top-left corner of D5 is open, so no line can pass it.",
      set: [[73,2]] },
    // 54
    { hint: "Only one side of the top-left corner of D6 is open, so no line can pass it.",
      set: [[32,2]] },
    // 55
    { hint: "Suppose the top of B6 is a line.\nThen the bottom of B6, the left of B6 and the left of C6 are crosses, since the 1 at B6 already has 1 line.\nNow the line at the top-left corner of C6 has nowhere to go.\nThat is not possible, so the top of B6 must be a cross.",
      set: [[31,2]] },
    // 56
    { hint: "Only one side of the top-left corner of C6 is open, so no line can pass it.",
      set: [[79,2]] },
    // 57
    { hint: "The line at the bottom-left corner of C6 must go on, and only one way is open.",
      set: [[37,1]] },
    // 58
    { hint: "The 1 at B6 already has 1 line.",
      set: [[78,2]] },
    // 59
    { hint: "The line at the bottom-left corner of B6 must go on, and only one way is open.",
      set: [[36,1]] },
    // 60
    { hint: "The line at the bottom-left corner of A6 must go on, and only one way is open.",
      set: [[77,1]] },
    // 61
    { hint: "The 2 at A6 already has 2 lines.",
      set: [[30,2]] },
    // 62
    { hint: "The line at the top-left corner of A6 must go on, and only one way is open.",
      set: [[70,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
