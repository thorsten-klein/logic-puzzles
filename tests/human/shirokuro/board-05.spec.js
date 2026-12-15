// Shirokuro, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shirokuro', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoic2hpcm9rdXJvIiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiIyMDAxMjAwMDEwMTExMjExMjAxMTAwMTAyMDAwMjIwMDAwMDExMjIxMjIyMDAyMDIxMDAyMDAxMTIwMjIwMTIyMTAwMTEwMTAyMTAyMDAxMDAyMDIwMTAwMDIwMTEyMjExMjEyIn19',
  steps: [
    // 1
    { hint: "This circle can only be joined one way.",
      set: [[4,1]] },
    // 2
    { hint: "This circle can only be joined one way.",
      set: [[7,1]] },
    // 3
    { hint: "This circle can only be joined one way.",
      set: [[8,1]] },
    // 4
    { hint: "This circle can only be joined one way.",
      set: [[0,1]] },
    // 5
    { hint: "This circle can only be joined one way.",
      set: [[6,1]] },
    // 6
    { hint: "This circle can only be joined one way.",
      set: [[10,1]] },
    // 7
    { hint: "This circle can only be joined one way.",
      set: [[11,1]] },
    // 8
    { hint: "This circle can only be joined one way.",
      set: [[14,1]] },
    // 9
    { hint: "This circle can only be joined one way.",
      set: [[15,1]] },
    // 10
    { hint: "This circle can only be joined one way.",
      set: [[17,1]] },
    // 11
    { hint: "This circle can only be joined one way.",
      set: [[31,1]] },
    // 12
    { hint: "This circle can only be joined one way.",
      set: [[20,1]] },
    // 13
    { hint: "This circle can only be joined one way.",
      set: [[21,1]] },
    // 14
    { hint: "This circle can only be joined one way.",
      set: [[25,1]] },
    // 15
    { hint: "This circle can only be joined one way.",
      set: [[24,1]] },
    // 16
    { hint: "This circle can only be joined one way.",
      set: [[43,1]] },
    // 17
    { hint: "This circle can only be joined one way.",
      set: [[29,1]] },
    // 18
    { hint: "This circle can only be joined one way.",
      set: [[36,1]] },
    // 19
    { hint: "This circle can only be joined one way.",
      set: [[37,1]] },
    // 20
    { hint: "This circle can only be joined one way.",
      set: [[50,1]] },
    // 21
    { hint: "This circle can only be joined one way.",
      set: [[53,1]] },
    // 22
    { hint: "This circle can only be joined one way.",
      set: [[48,1]] },
    // 23
    { hint: "This circle can only be joined one way.",
      set: [[33,1]] },
    // 24
    { hint: "This circle can only be joined one way.",
      set: [[55,1]] },
    // 25
    { hint: "This circle can only be joined one way.",
      set: [[52,1]] },
    // 26
    { hint: "This circle can only be joined one way.",
      set: [[47,1]] },
    // 27
    { hint: "This circle can only be joined one way.",
      set: [[39,1]] },
    // 28
    { hint: "This circle can only be joined one way.",
      set: [[54,1]] },
    // 29
    { hint: "This circle can only be joined one way.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
