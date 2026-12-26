// Yajisan-Kazusan, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-kazusan', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1rYXp1c2FuIiwiZCI6eyJyIjo1LCJjIjo1LCJuIjoiLiwwMywxMSwxMiwuLC4sMDEsLiwuLC4sLiwuLC4sLiwxMCwuLDExLDAxLC4sMjIsMDMsLiwuLC4sMTAifX0',
  steps: [
    // 1
    { hint: "Suppose C1 is a shaded cell.\nThen B1 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at B1: This white clue must be true, but it already sees 1 shaded cell, not 0. So C1 is a white cell.",
      set: [[2,2]] },
    // 2
    { hint: "Suppose B2 is a white cell.\nThen B3, B4 and B5 are white cells, since the white clue at B2 already sees its 0 shaded cells.\nNow a rule is broken at B4: This white clue must be true, but it can see at most 0 shaded cells, not 1. So B2 is a shaded cell.",
      set: [[6,1]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[1,2]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[5,2]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 7
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[3,2],[4,2]] },
    // 8
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[0,1]] },
    // 9
    { hint: "Suppose A3 is a shaded cell.\nNow B1 and A2 can no longer connect. So A3 is a white cell.",
      set: [[10,2]] },
    // 10
    { hint: "Suppose B5 is a shaded cell.\nThen A5 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at A5: This white clue must be true, but it already sees 1 shaded cell, not 0. So B5 is a white cell.",
      set: [[21,2]] },
    // 11
    { hint: "This clue can not be true any more, so its cell must be shaded.",
      set: [[16,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 14
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[22,2]] },
    // 15
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[12,1]] },
    // 16
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 17
    { hint: "Suppose A5 is a shaded cell.\nNow B1 and A2 can no longer connect. So A5 is a white cell.",
      set: [[20,2]] },
    // 18
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[23,2],[24,2]] },
    // 19
    { hint: "Suppose E4 is a shaded cell.\nThen E3 and E2 are white cells, since the white clue at E5 already sees its 1 shaded cells.\nNow a rule is broken at E3: This white clue must be true, but it can see at most 0 shaded cells, not 1. So E4 is a white cell.",
      set: [[19,2]] },
    // 20
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[18,1]] },
    // 21
    { hint: "Suppose E3 is a shaded cell.\nNow B1 and A2 can no longer connect. So E3 is a white cell.",
      set: [[14,2]] },
    // 22
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
