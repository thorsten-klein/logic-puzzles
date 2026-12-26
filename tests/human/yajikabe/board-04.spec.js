// Yajikabe, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajikabe', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoieWFqaWthYmUiLCJkIjp7InIiOjgsImMiOjgsIm4iOiIuLC4sLiwuLC4sLiwuLDIxLDQzLC4sLiwyMywuLDEwLC4sLiwuLC4sLiw0MSwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sNDIsLiw1Miw1MywuLC4sMjEsLiwzMCwuLC4sLiwzMCwuLC4sLiwxMSwuLC4sMTAsLiwuLC4sMjMsLiwuLC4ifX0',
  steps: [
    // 1
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[5,1]] },
    // 2
    { hint: "This 4 needs more shaded cells in its direction.",
      set: [[27,1],[35,1],[51,1],[59,1]] },
    // 3
    { hint: "This 5 needs more shaded cells in its direction.",
      set: [[41,1],[42,1],[44,1],[46,1],[47,1]] },
    // 4
    { hint: "This 3 needs more shaded cells in its direction.",
      set: [[29,1],[21,1]] },
    // 5
    { hint: "This 1 needs more shaded cells in its direction.",
      set: [[61,1]] },
    // 6
    { hint: "Suppose G4 is a white cell.\nNow F1 and G6 can no longer connect. So G4 is a shaded cell.",
      set: [[30,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[22,2]] },
    // 8
    { hint: "Suppose G5 is a white cell.\nNow F1 and G6 can no longer connect. So G5 is a shaded cell.",
      set: [[38,1]] },
    // 9
    { hint: "Suppose A7 is a shaded cell.\nNow F1 and A7 can no longer connect. So A7 is a white cell.",
      set: [[48,2]] },
    // 10
    { hint: "Suppose G8 is a white cell.\nNow F1 and F8 can no longer connect. So G8 is a shaded cell.",
      set: [[62,1]] },
    // 11
    { hint: "This 2 already sees its 2 shaded cells.",
      set: [[63,2]] },
    // 12
    { hint: "Suppose G7 is a white cell.\nNow F1 and F8 can no longer connect. So G7 is a shaded cell.",
      set: [[54,1]] },
    // 13
    { hint: "No 2×2 block may be all shaded.",
      set: [[55,2]] },
    // 14
    { hint: "Suppose B2 is a white cell.\nThen C2, E2, G2 and H2 are shaded cells, since this 4 needs more shaded cells in its direction.\nNow a rule is broken at D2: This 2 already sees its 2 shaded cells. So B2 is a shaded cell.",
      set: [[9,1]] },
    // 15
    { hint: "Suppose C2 is a white cell.\nThen E2, G2 and H2 are shaded cells, since this 4 needs more shaded cells in its direction.\nNow a rule is broken at D2: This 2 already sees its 2 shaded cells. So C2 is a shaded cell.",
      set: [[10,1]] },
    // 16
    { hint: "Suppose H3 is a shaded cell.\nThen H2 and H4 are white cells, since this 2 already sees its 2 shaded cells.\nNow F1 and H3 can no longer connect. So H3 is a white cell.",
      set: [[23,2]] },
    // 17
    { hint: "Suppose E1 is a white cell.\nNow F1 and B2 can no longer connect. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 18
    { hint: "Suppose G2 is a white cell.\nThen E2 and H2 are shaded cells, since this 4 needs more shaded cells in its direction.\nNow E1 and H2 can no longer connect. So G2 is a shaded cell.",
      set: [[14,1]] },
    // 19
    { hint: "Suppose G1 is a white cell.\nNow E1 and G2 can no longer connect. So G1 is a shaded cell.",
      set: [[6,1]] },
    // 20
    { hint: "Suppose A5 is a white cell.\nThen E5, C5 and B5 are shaded cells, since this 4 needs more shaded cells in its direction.\nNow a rule is broken at B5, C5, B6 and C6: No 2×2 block may be all shaded. So A5 is a shaded cell.",
      set: [[32,1]] },
    // 21
    { hint: "This 1 already sees its 1 shaded cells.",
      set: [[24,2],[16,2],[0,2]] },
    // 22
    { hint: "Suppose B5 is a white cell.\nNow E1 and A5 can no longer connect. So B5 is a shaded cell.",
      set: [[33,1]] },
    // 23
    { hint: "No 2×2 block may be all shaded.",
      set: [[34,2]] },
    // 24
    { hint: "This 4 needs more shaded cells in its direction.",
      set: [[36,1]] },
    // 25
    { hint: "No 2×2 block may be all shaded.",
      set: [[28,2]] },
    // 26
    { hint: "This 3 already sees its 3 shaded cells.",
      set: [[25,2],[17,2],[1,2]] },
    // 27
    { hint: "Suppose C1 is a white cell.\nNow E1 and B2 can no longer connect. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 28
    { hint: "Suppose D1 is a white cell.\nNow C1 and E1 can no longer connect. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 29
    { hint: "Suppose E2 is a white cell.\nNow C1 and F3 can no longer connect. So E2 is a shaded cell.",
      set: [[12,1]] },
    // 30
    { hint: "This 4 already sees its 4 shaded cells.",
      set: [[15,2]] },
    // 31
    { hint: "This 2 needs more shaded cells in its direction.",
      set: [[31,1]] },
    // 32
    { hint: "Suppose C3 is a white cell.\nNow C1 and D4 can no longer connect. So C3 is a shaded cell.",
      set: [[18,1]] },
    // 33
    { hint: "Suppose E3 is a white cell.\nNow C1 and F3 can no longer connect. So E3 is a shaded cell.",
      set: [[20,1]] },
    // 34
    { hint: "Suppose C4 is a white cell.\nNow C1 and D4 can no longer connect. So C4 is a shaded cell.",
      set: [[26,1]] },
    // 35
    { hint: "Suppose C7 is a white cell.\nNow C1 and A5 can no longer connect. So C7 is a shaded cell.",
      set: [[50,1]] },
    // 36
    { hint: "No 2×2 block may be all shaded.",
      set: [[58,2]] },
    // 37
    { hint: "Suppose E7 is a white cell.\nNow C1 and A5 can no longer connect. So E7 is a shaded cell.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
