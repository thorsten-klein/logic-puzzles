// Aqre, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAxMDEwMTAxMDIwMTAxMDEwMjAyMDMwNDA0MDIwMjAzMDMwNDAwMDIwMzAzMDAwMDAyIiwibiI6Ii0xLDEsNiwyLDMifX0',
  steps: [
    // 1
    { hint: "This room needs 3 shaded cells.",
      set: [[11,1],[12,1],[17,1]] },
    // 2
    { hint: "Suppose A1 is a shaded cell.\nThen B1, C1, D1, A2, B2 and C2 are white cells, since the room at A1 already has its 1 shaded cells.\nNow A1 and B3 can no longer connect. So A1 is a white cell.",
      set: [[0,2]] },
    // 3
    { hint: "Suppose B1 is a shaded cell.\nThen C1, D1, A2, B2 and C2 are white cells, since the room at A1 already has its 1 shaded cells.\nNow B1 and B3 can no longer connect. So B1 is a white cell.",
      set: [[1,2]] },
    // 4
    { hint: "Suppose C1 is a shaded cell.\nThen D1, A2, B2 and C2 are white cells, since the room at A1 already has its 1 shaded cells.\nNow C1 and B3 can no longer connect. So C1 is a white cell.",
      set: [[2,2]] },
    // 5
    { hint: "Four white cells in a row are not allowed.",
      set: [[3,1]] },
    // 6
    { hint: "This room already has its 1 shaded cells.",
      set: [[5,2],[6,2],[7,2]] },
    // 7
    { hint: "Four white cells in a row are not allowed.",
      set: [[8,1]] },
    // 8
    { hint: "Suppose E1 is a white cell.\nThen E2, D3, E3, E4 and E5 are shaded cells, since the room at E1 needs 6 shaded cells.\nNow a rule is broken at E2, E3, E4 and E5: Four shaded cells in a column are not allowed. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 9
    { hint: "Suppose E2 is a white cell.\nThen D3, E3, E4 and E5 are shaded cells, since the room at E1 needs 6 shaded cells.\nNow a rule is broken at B3, C3, D3 and E3: Four shaded cells in a row are not allowed. So E2 is a shaded cell.",
      set: [[9,1]] },
    // 10
    { hint: "Suppose D3 is a white cell.\nThen E3, E4 and E5 are shaded cells, since the room at E1 needs 6 shaded cells.\nNow a rule is broken at E1, E2, E3 and E4: Four shaded cells in a column are not allowed. So D3 is a shaded cell.",
      set: [[13,1]] },
    // 11
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[18,2]] },
    // 12
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[10,2]] },
    // 13
    { hint: "Four white cells in a column are not allowed.",
      set: [[15,1]] },
    // 14
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[14,2]] },
    // 15
    { hint: "This room needs 6 shaded cells.",
      set: [[19,1],[24,1]] },
    // 16
    { hint: "Suppose C5 is a white cell.\nNow D1 and E4 can no longer connect. So C5 is a shaded cell.",
      set: [[22,1]] },
    // 17
    { hint: "Suppose D5 is a white cell.\nNow D1 and E4 can no longer connect. So D5 is a shaded cell.",
      set: [[23,1]] },
    // 18
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[21,2]] },
    // 19
    { hint: "Suppose B4 is a white cell.\nNow D1 and A4 can no longer connect. So B4 is a shaded cell.",
      set: [[16,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
