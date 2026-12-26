// Sashikabe, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikabe', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWJlIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCwwLDAsNSwwLDAsMCw0MCwwLDAsNDAsMCwwLDAsMCwwLDQxLDAsNDMsMCwwLDAsNDMsNCwwLDAsMCwwLDAsMCwwLDQxLDAsMCwwLDAsNDMsMCwwLDAsNDEsMCwwLDAsMCwwLDAsNCw0MiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose C2 is a white cell.\nNow the white area at D1 is not an L shape. So C2 is a shaded cell.",
      set: [[9,1]] },
    // 2
    { hint: "Suppose E2 is a white cell.\nNow the white area at D1 is not an L shape. So E2 is a shaded cell.",
      set: [[11,1]] },
    // 3
    { hint: "Suppose B2 is a white cell.\nNow C2 and E2 can no longer connect. So B2 is a shaded cell.",
      set: [[8,1]] },
    // 4
    { hint: "Suppose A3 is a white cell.\nNow B2 and E2 can no longer connect. So A3 is a shaded cell.",
      set: [[14,1]] },
    // 5
    { hint: "Suppose A1 is a shaded cell.\nNow the white area at A2 is closed, but it is not an L shape. So A1 is a white cell.",
      set: [[0,2]] },
    // 6
    { hint: "Suppose B1 is a shaded cell.\nNow the white area at A1 is closed, but it is not an L shape. So B1 is a white cell.",
      set: [[1,2]] },
    // 7
    { hint: "Suppose C1 is a white cell.\nNow the white area at A1 is not an L shape. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 8
    { hint: "Suppose B3 is a white cell.\nNow the white area at B3 is not an L shape. So B3 is a shaded cell.",
      set: [[15,1]] },
    // 9
    { hint: "Suppose D3 is a white cell.\nNow the white area at D1 is not an L shape. So D3 is a shaded cell.",
      set: [[17,1]] },
    // 10
    { hint: "Suppose E1 is a shaded cell.\nNow the white area at D1 is closed, but it is not an L shape. So E1 is a white cell.",
      set: [[4,2]] },
    // 11
    { hint: "Suppose F1 is a shaded cell.\nNow the L shape at D1 does not fit its clue. So F1 is a white cell.",
      set: [[5,2]] },
    // 12
    { hint: "Suppose F2 is a white cell.\nNow the white area at D1 is not an L shape. So F2 is a shaded cell.",
      set: [[12,1]] },
    // 13
    { hint: "Suppose A4 is a white cell.\nNow C1 and E2 can no longer connect. So A4 is a shaded cell.",
      set: [[21,1]] },
    // 14
    { hint: "Suppose D4 is a white cell.\nNow the white area at C3 is not an L shape. So D4 is a shaded cell.",
      set: [[24,1]] },
    // 15
    { hint: "Suppose E4 is a white cell.\nNow C1 and D3 can no longer connect. So E4 is a shaded cell.",
      set: [[25,1]] },
    // 16
    { hint: "Suppose F3 is a shaded cell.\nNow the white area at E3 is closed, but it is not an L shape. So F3 is a white cell.",
      set: [[19,2]] },
    // 17
    { hint: "Suppose G2 is a white cell.\nNow C1 and E2 can no longer connect. So G2 is a shaded cell.",
      set: [[13,1]] },
    // 18
    { hint: "Suppose G1 is a white cell.\nNow the L shape at D1 does not fit its clue. So G1 is a shaded cell.",
      set: [[6,1]] },
    // 19
    { hint: "Suppose G3 is a white cell.\nNow C1 and G1 can no longer connect. So G3 is a shaded cell.",
      set: [[20,1]] },
    // 20
    { hint: "Suppose F4 is a shaded cell.\nNow the white area at E3 is closed, but it is not an L shape. So F4 is a white cell.",
      set: [[26,2]] },
    // 21
    { hint: "Suppose G4 is a white cell.\nNow the white area at E3 is not an L shape. So G4 is a shaded cell.",
      set: [[27,1]] },
    // 22
    { hint: "Suppose A5 is a white cell.\nNow C1 and G1 can no longer connect. So A5 is a shaded cell.",
      set: [[28,1]] },
    // 23
    { hint: "Suppose B5 is a white cell.\nNow the white area at C3 is not an L shape. So B5 is a shaded cell.",
      set: [[29,1]] },
    // 24
    { hint: "Suppose C5 is a white cell.\nNow the white area at C3 is not an L shape. So C5 is a shaded cell.",
      set: [[30,1]] },
    // 25
    { hint: "Suppose E5 is a white cell.\nNow C1 and G1 can no longer connect. So E5 is a shaded cell.",
      set: [[32,1]] },
    // 26
    { hint: "Suppose F5 is a white cell.\nNow the white area at E3 is not an L shape. So F5 is a shaded cell.",
      set: [[33,1]] },
    // 27
    { hint: "Suppose G5 is a white cell.\nNow C1 and G1 can no longer connect. So G5 is a shaded cell.",
      set: [[34,1]] },
    // 28
    { hint: "Suppose D6 is a shaded cell.\nNow the white area at D5 is closed, but it is not an L shape. So D6 is a white cell.",
      set: [[38,2]] },
    // 29
    { hint: "Suppose E6 is a white cell.\nNow the white area at D5 is not an L shape. So E6 is a shaded cell.",
      set: [[39,1]] },
    // 30
    { hint: "Suppose G6 is a white cell.\nNow the white area at F6 is not an L shape. So G6 is a shaded cell.",
      set: [[41,1]] },
    // 31
    { hint: "Suppose C7 is a white cell.\nNow C1 and G1 can no longer connect. So C7 is a shaded cell.",
      set: [[44,1]] },
    // 32
    { hint: "Suppose D7 is a white cell.\nNow C1 and G1 can no longer connect. So D7 is a shaded cell.",
      set: [[45,1]] },
    // 33
    { hint: "Suppose C6 is a shaded cell.\nNow the white area at D5 is closed, but it is not an L shape. So C6 is a white cell.",
      set: [[37,2]] },
    // 34
    { hint: "Suppose A6 is a white cell.\nNow C1 and G1 can no longer connect. So A6 is a shaded cell.",
      set: [[35,1]] },
    // 35
    { hint: "Suppose A7 is a white cell.\nNow C1 and G1 can no longer connect. So A7 is a shaded cell.",
      set: [[42,1]] },
    // 36
    { hint: "Suppose B7 is a white cell.\nNow the white area at D5 is not an L shape. So B7 is a shaded cell.",
      set: [[43,1]] },
    // 37
    { hint: "Suppose E7 is a white cell.\nNow the white area at F6 is closed, but it is not an L shape. So E7 is a shaded cell.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
