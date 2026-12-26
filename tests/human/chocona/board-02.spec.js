// Chocona, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chocona', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hvY29uYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAzMDMwMzAzMDMwMzAzMDAwMDAwMDEwNDA0MDQwMDAxMDEwMjA0MDIwMTAyMDIwMjAyIiwibiI6Ii0xLDAsNSw2LDMifX0',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[10,2],[15,2],[16,2],[20,2]] },
    // 2
    { hint: "Suppose A1 is a white cell.\nThen B1, C1, D1, E1, A2 and B2 are shaded cells, since the room at A1 needs 6 shaded cells.\nNow the shaded area at B1 can not become a rectangle. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 3
    { hint: "Suppose B1 is a white cell.\nThen C1, D1, E1, A2 and B2 are shaded cells, since the room at A1 needs 6 shaded cells.\nNow the shaded area at A1 can not become a rectangle. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 4
    { hint: "Suppose A2 is a white cell.\nThen C1, D1, E1 and B2 are shaded cells, since the room at A1 needs 6 shaded cells.\nNow the shaded area at A1 can not become a rectangle. So A2 is a shaded cell.",
      set: [[5,1]] },
    // 5
    { hint: "Suppose B2 is a white cell.\nNow the shaded area at A1 can not become a rectangle. So B2 is a shaded cell.",
      set: [[6,1]] },
    // 6
    { hint: "Suppose B3 is a shaded cell.\nNow the shaded area at A1 can not become a rectangle. So B3 is a white cell.",
      set: [[11,2]] },
    // 7
    { hint: "This room needs 3 shaded cells.",
      set: [[12,1],[13,1],[18,1]] },
    // 8
    { hint: "Suppose C2 is a shaded cell.\nNow the shaded area at A1 can not become a rectangle. So C2 is a white cell.",
      set: [[7,2]] },
    // 9
    { hint: "Suppose C1 is a shaded cell.\nNow the shaded area at A1 can not become a rectangle. So C1 is a white cell.",
      set: [[2,2]] },
    // 10
    { hint: "This room needs 6 shaded cells.",
      set: [[3,1],[4,1]] },
    // 11
    { hint: "Suppose D2 is a shaded cell.\nNow the shaded area at D1 can not become a rectangle. So D2 is a white cell.",
      set: [[8,2]] },
    // 12
    { hint: "Suppose E2 is a shaded cell.\nNow the shaded area at D1 can not become a rectangle. So E2 is a white cell.",
      set: [[9,2]] },
    // 13
    { hint: "Suppose C4 is a white cell.\nNow the shaded area at C3 can not become a rectangle. So C4 is a shaded cell.",
      set: [[17,1]] },
    // 14
    { hint: "Suppose E4 is a white cell.\nThen B5, C5, D5 and E5 are shaded cells, since the room at C4 needs 5 shaded cells.\nNow the shaded area at C3 can not become a rectangle. So E4 is a shaded cell.",
      set: [[19,1]] },
    // 15
    { hint: "Suppose E3 is a white cell.\nNow the shaded area at C3 can not become a rectangle. So E3 is a shaded cell.",
      set: [[14,1]] },
    // 16
    { hint: "Suppose C5 is a white cell.\nThen B5, D5 and E5 are shaded cells, since the room at C4 needs 5 shaded cells.\nNow the shaded area at C3 can not become a rectangle. So C5 is a shaded cell.",
      set: [[22,1]] },
    // 17
    { hint: "Suppose B5 is a shaded cell.\nNow the shaded area at C3 can not become a rectangle. So B5 is a white cell.",
      set: [[21,2]] },
    // 18
    { hint: "This room needs 5 shaded cells.",
      set: [[23,1],[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
