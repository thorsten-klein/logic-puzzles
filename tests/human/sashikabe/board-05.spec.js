// Sashikabe, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikabe', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWJlIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCwwLDQxLDAsMSwwLDQyLDAsNDMsMCwwLDQwLDAsMCwwLDAsMCwwLDAsNDEsMCw0MywwLDAsNDMsMCwwLDAsMCw0MCwwLDAsMCwwLDAsMCwwLDAsMCwwLDQzLDEsMCw0MywwLDEsMCwwLDQwIn19',
  steps: [
    // 1
    { hint: "Suppose F2 is a white cell.\nNow the white area at E1 is not an L shape. So F2 is a shaded cell.",
      set: [[12,1]] },
    // 2
    { hint: "Suppose F5 is a white cell.\nNow the white area at F5 is not an L shape. So F5 is a shaded cell.",
      set: [[33,1]] },
    // 3
    { hint: "Suppose G2 is a white cell.\nNow F2 and F5 can no longer connect. So G2 is a shaded cell.",
      set: [[13,1]] },
    // 4
    { hint: "Suppose F1 is a shaded cell.\nNow the white area at G1 is closed, but it is not an L shape. So F1 is a white cell.",
      set: [[5,2]] },
    // 5
    { hint: "Suppose D2 is a white cell.\nNow the white area at E1 is not an L shape. So D2 is a shaded cell.",
      set: [[10,1]] },
    // 6
    { hint: "Suppose E3 is a white cell.\nNow the white area at E1 is not an L shape. So E3 is a shaded cell.",
      set: [[18,1]] },
    // 7
    { hint: "Suppose G3 is a white cell.\nNow D2 and F2 can no longer connect. So G3 is a shaded cell.",
      set: [[20,1]] },
    // 8
    { hint: "Suppose F4 is a shaded cell.\nNow the white area at F3 is closed, but it is not an L shape. So F4 is a white cell.",
      set: [[26,2]] },
    // 9
    { hint: "Suppose G4 is a white cell.\nNow D2 and F2 can no longer connect. So G4 is a shaded cell.",
      set: [[27,1]] },
    // 10
    { hint: "Suppose E4 is a shaded cell.\nNow the white area at F3 is closed, but it is not an L shape. So E4 is a white cell.",
      set: [[25,2]] },
    // 11
    { hint: "Suppose C3 is a white cell.\nNow D2 and F2 can no longer connect. So C3 is a shaded cell.",
      set: [[16,1]] },
    // 12
    { hint: "Suppose D3 is a white cell.\nNow the white area at D3 is not an L shape. So D3 is a shaded cell.",
      set: [[17,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[9,2]] },
    // 14
    { hint: "Suppose B1 is a white cell.\nNow the white area at B1 is not an L shape. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 15
    { hint: "Suppose A1 is a white cell.\nNow B1 and D2 can no longer connect. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 16
    { hint: "Suppose D1 is a white cell.\nNow the white area at C1 is not an L shape. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 17
    { hint: "Suppose A2 is a white cell.\nNow A1 and D1 can no longer connect. So A2 is a shaded cell.",
      set: [[7,1]] },
    // 18
    { hint: "Suppose A3 is a white cell.\nNow A1 and D1 can no longer connect. So A3 is a shaded cell.",
      set: [[14,1]] },
    // 19
    { hint: "Suppose B3 is a white cell.\nNow the white area at C1 is not an L shape. So B3 is a shaded cell.",
      set: [[15,1]] },
    // 20
    { hint: "Suppose C4 is a white cell.\nNow A1 and F2 can no longer connect. So C4 is a shaded cell.",
      set: [[23,1]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[22,2]] },
    // 22
    { hint: "Suppose A5 is a white cell.\nNow the white area at A4 is not an L shape. So A5 is a shaded cell.",
      set: [[28,1]] },
    // 23
    { hint: "Suppose C5 is a white cell.\nNow the white area at A4 is not an L shape. So C5 is a shaded cell.",
      set: [[30,1]] },
    // 24
    { hint: "Suppose D5 is a white cell.\nNow the white area at F3 is not an L shape. So D5 is a shaded cell.",
      set: [[31,1]] },
    // 25
    { hint: "Suppose E5 is a white cell.\nNow the white area at F3 is not an L shape. So E5 is a shaded cell.",
      set: [[32,1]] },
    // 26
    { hint: "Suppose G5 is a white cell.\nNow A1 and F2 can no longer connect. So G5 is a shaded cell.",
      set: [[34,1]] },
    // 27
    { hint: "Suppose A6 is a white cell.\nNow A1 and A5 can no longer connect. So A6 is a shaded cell.",
      set: [[35,1]] },
    // 28
    { hint: "Suppose B6 is a white cell.\nNow A1 and A5 can no longer connect. So B6 is a shaded cell.",
      set: [[36,1]] },
    // 29
    { hint: "Suppose C6 is a white cell.\nNow A1 and A5 can no longer connect. So C6 is a shaded cell.",
      set: [[37,1]] },
    // 30
    { hint: "No 2×2 block may be all shaded.",
      set: [[38,2]] },
    // 31
    { hint: "Suppose E6 is a white cell.\nNow the white area at D6 is not an L shape. So E6 is a shaded cell.",
      set: [[39,1]] },
    // 32
    { hint: "Suppose F7 is a white cell.\nNow the white area at F6 is not an L shape. So F7 is a shaded cell.",
      set: [[47,1]] },
    // 33
    { hint: "Suppose E7 is a white cell.\nNow A1 and F7 can no longer connect. So E7 is a shaded cell.",
      set: [[46,1]] },
    // 34
    { hint: "Suppose C7 is a shaded cell.\nNow the white area at D6 is closed, but it is not an L shape. So C7 is a white cell.",
      set: [[44,2]] },
    // 35
    { hint: "Suppose A7 is a white cell.\nNow the L shape at D6 does not fit its clue. So A7 is a shaded cell.",
      set: [[42,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
