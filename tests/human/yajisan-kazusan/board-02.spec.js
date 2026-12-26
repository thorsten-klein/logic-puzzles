// Yajisan-Kazusan, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajisan-kazusan', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFqaXNhbi1rYXp1c2FuIiwiZCI6eyJyIjo2LCJjIjo2LCJuIjoiLiwuLC4sLiwuLC4sLiwwMSwuLDIyLC4sMjIsMDMsLiwwMSwuLC4sLiwuLC4sMDMsMDAsMTIsLiwuLC4sLiwuLC4sLiwuLDIzLDEyLC4sMTAsLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose B3 is a shaded cell.\nThen B2 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at B2: This white clue must be true, but it already sees 1 shaded cell, not 0. So B3 is a white cell.",
      set: [[13,2]] },
    // 2
    { hint: "Suppose D3 is a shaded cell.\nThen D4 is a white cell, since shaded cells must never touch by a side.\nNow the white clue at D4 is not true. So D3 is a white cell.",
      set: [[15,2]] },
    // 3
    { hint: "Suppose C4 is a shaded cell.\nThen C3 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at C3: This white clue must be true, but it already sees 1 shaded cell, not 0. So C4 is a white cell.",
      set: [[20,2]] },
    // 4
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[21,2],[22,2],[23,2]] },
    // 5
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[9,2],[3,2]] },
    // 6
    { hint: "Suppose A2 is a white cell.\nThen C2 and B2 are shaded cells, since the white clue at D2 needs every open cell in its direction shaded.\nNow a rule is broken at B2 and C2: Shaded cells must never touch by a side. So A2 is a shaded cell.",
      set: [[6,1]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[0,2]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 9
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 10
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[19,2],[25,2],[31,2]] },
    // 11
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[8,1]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[2,2]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 14
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[16,2],[17,2]] },
    // 15
    { hint: "This white clue already sees its 0 shaded cells.",
      set: [[26,2],[32,2]] },
    // 16
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[18,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 18
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[30,1]] },
    // 19
    { hint: "Suppose B1 is a shaded cell.\nNow A1 and C1 can no longer connect. So B1 is a white cell.",
      set: [[1,2]] },
    // 20
    { hint: "Suppose E2 is a shaded cell.\nThen F2 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at F2: This white clue must be true, but it already sees 3 shaded cells, not 2. So E2 is a white cell.",
      set: [[10,2]] },
    // 21
    { hint: "Suppose D6 is a white cell.\nThen E6 and F6 are shaded cells, since the white clue at B6 needs every open cell in its direction shaded.\nNow a rule is broken at E6 and F6: Shaded cells must never touch by a side. So D6 is a shaded cell.",
      set: [[33,1]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[34,2]] },
    // 24
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[35,1]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[29,2]] },
    // 26
    { hint: "Suppose E5 is a shaded cell.\nNow A1 and E6 can no longer connect. So E5 is a white cell.",
      set: [[28,2]] },
    // 27
    { hint: "This white clue needs every open cell in its direction shaded.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
