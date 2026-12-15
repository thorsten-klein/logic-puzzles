// No Four in a Row, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('no-four-in-a-row', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibm8tZm91ci1pbi1hLXJvdyIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAyMjAwMjAwMTIyMTEwMTAwMDAwMDAwMjAwMDAwMDAwMTAwMDIwMDIxMDAwMDAxMDAyMDAxMTAxMjAxMDIwMjIifX0',
  steps: [
    // 1
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[13,2]] },
    // 2
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[54,2]] },
    // 3
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[45,1]] },
    // 4
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[61,1]] },
    // 5
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[37,2]] },
    // 6
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[38,1]] },
    // 7
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[31,2]] },
    // 8
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[15,1]] },
    // 9
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[47,1]] },
    // 10
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[59,2]] },
    // 11
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[44,2]] },
    // 12
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[30,1]] },
    // 13
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[22,2]] },
    // 14
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[4,1]] },
    // 15
    { hint: "Suppose F3 is an O.\nThen F4 is a X, since four Os may not line up. This cell must be X.\nThen E3 is an O, since four Xs may not line up. This cell must be O.\nThen D3 is a X, since four Os may not line up. This cell must be X.\nNow a rule is broken at E3, F3, G3 and H3: Four Xs may not line up. This cell must be O.\nThat is not possible, so F3 must be a X.",
      set: [[21,1]] },
    // 16
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[3,2]] },
    // 17
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[0,1]] },
    // 18
    { hint: "Suppose B3 is an O.\nThen B4 and A4 are Xs, since four Os may not line up. This cell must be X.\nThen C3 and A3 are Os, since four Xs may not line up. This cell must be O.\nThen D4 and D3 are Xs, since four Os may not line up. This cell must be X.\nThen C4 and A7 are Os, since four Xs may not line up. This cell must be O.\nNow a rule is broken at C1, C2, C3 and C4: Four Xs may not line up. This cell must be O.\nThat is not possible, so B3 must be a X.",
      set: [[17,1]] },
    // 19
    { hint: "Suppose E4 is an O.\nThen D3 and E3 are Xs, since four Os may not line up. This cell must be X.\nThen F4 is an O, since four Xs may not line up. This cell must be O.\nThen D6 is a X, since four Os may not line up. This cell must be X.\nThen C5 and C3 are Os, since four Xs may not line up. This cell must be O.\nThen D5 and C4 are Xs, since four Os may not line up. This cell must be X.\nNow a rule is broken at A2, B3, C4 and D5: Four Xs may not line up. This cell must be O.\nThat is not possible, so E4 must be a X.",
      set: [[28,1]] },
    // 20
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[20,2]] },
    // 21
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[7,2]] },
    // 22
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[35,2]] },
    // 23
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[34,1]] },
    // 24
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[43,2]] },
    // 25
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[29,1]] },
    // 26
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[27,2]] },
    // 27
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[6,1]] },
    // 28
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[18,1]] },
    // 29
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[25,2]] },
    // 30
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[19,1]] },
    // 31
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[16,2]] },
    // 32
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[51,1]] },
    // 33
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[42,1]] },
    // 34
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[26,2]] },
    // 35
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[24,1]] },
    // 36
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[48,2]] },
    // 37
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[33,2]] },
    // 38
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[41,1]] },
    // 39
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[50,2]] },
    // 40
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
