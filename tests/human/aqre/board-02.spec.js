// Aqre, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAyMDIwMDAwMDAwMjAyMDAwMTAwMDIwMjAxMDEwMDAyMDIwMjAxMDQwMzAzMDMwNDA0IiwibiI6IjUsMSw3LDAsMSJ9fQ',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[20,2],[21,2],[22,2]] },
    // 2
    { hint: "Four white cells in a row are not allowed.",
      set: [[23,1]] },
    // 3
    { hint: "This room already has its 1 shaded cells.",
      set: [[19,2],[24,2]] },
    // 4
    { hint: "Suppose D2 is a shaded cell.\nThen C3, D3 and D4 are white cells, since the room at D2 already has its 1 shaded cells.\nNow D2 and D5 can no longer connect. So D2 is a white cell.",
      set: [[8,2]] },
    // 5
    { hint: "Suppose C3 is a shaded cell.\nThen D3 and D4 are white cells, since the room at D2 already has its 1 shaded cells.\nNow C3 and D5 can no longer connect. So C3 is a white cell.",
      set: [[12,2]] },
    // 6
    { hint: "Suppose D3 is a shaded cell.\nThen D4 is a white cell, since the room at D2 already has its 1 shaded cells.\nNow D3 and D5 can no longer connect. So D3 is a white cell.",
      set: [[13,2]] },
    // 7
    { hint: "This room needs 1 shaded cells.",
      set: [[18,1]] },
    // 8
    { hint: "Suppose C1 is a white cell.\nThen D1, E1, C2, E2 and E3 are shaded cells, since the room at C1 needs 5 shaded cells.\nNow D1 and C2 can no longer connect. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 9
    { hint: "Suppose B4 is a white cell.\nNow C1 and D4 can no longer connect. So B4 is a shaded cell.",
      set: [[16,1]] },
    // 10
    { hint: "Suppose C4 is a white cell.\nNow C1 and D4 can no longer connect. So C4 is a shaded cell.",
      set: [[17,1]] },
    // 11
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[15,2]] },
    // 12
    { hint: "Suppose B3 is a white cell.\nNow C1 and B4 can no longer connect. So B3 is a shaded cell.",
      set: [[11,1]] },
    // 13
    { hint: "Suppose A1 is a white cell.\nThen B1, A2, B2 and A3 are shaded cells, since the room at A1 needs 7 shaded cells.\nNow a rule is broken at B1, B2, B3 and B4: Four shaded cells in a column are not allowed. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 14
    { hint: "Suppose D1 is a white cell.\nThen E1, C2, E2 and E3 are shaded cells, since the room at C1 needs 5 shaded cells.\nNow A1 and E1 can no longer connect. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 15
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[1,2]] },
    // 16
    { hint: "This room needs 7 shaded cells.",
      set: [[5,1],[6,1],[10,1]] },
    // 17
    { hint: "Suppose C2 is a white cell.\nNow A1 and C1 can no longer connect. So C2 is a shaded cell.",
      set: [[7,1]] },
    // 18
    { hint: "Suppose E1 is a white cell.\nThen E2 and E3 are shaded cells, since the room at C1 needs 5 shaded cells.\nNow A1 and E2 can no longer connect. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 19
    { hint: "Suppose E2 is a white cell.\nThen E3 is a shaded cell, since four white cells in a column are not allowed.\nNow A1 and E3 can no longer connect. So E2 is a shaded cell.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
