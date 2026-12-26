// Aqre, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA0MDQwNDA0MDQwMjA0MDQwMDAwMDEwMjAzMDMwMDAwMDEwMjAzMDMwMDAxMDEwMTAzMDMwNTAxMDEwMTAzMDUwNTA2MDYwNiIsIm4iOiIzLDYsMywxLDMsMiwxIiwicHJlc2V0IjoiMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This room needs 3 shaded cells.",
      set: [[5,1],[11,1],[17,1]] },
    // 2
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[23,2]] },
    // 3
    { hint: "Suppose B3 is a shaded cell.\nThen A3, A4, B4, A5, B5 and A6 are white cells, since the room at A3 already has its 1 shaded cells.\nNow a rule is broken at A3, A4, A5 and A6: Four white cells in a column are not allowed. So B3 is a white cell.",
      set: [[13,2]] },
    // 4
    { hint: "Suppose A4 is a shaded cell.\nThen A3, B4, A5, B5 and A6 are white cells, since the room at A3 already has its 1 shaded cells.\nNow F1 and A4 can no longer connect. So A4 is a white cell.",
      set: [[18,2]] },
    // 5
    { hint: "Suppose B4 is a shaded cell.\nThen A3, A5, B5 and A6 are white cells, since the room at A3 already has its 1 shaded cells.\nNow a rule is broken at A3, A4, A5 and A6: Four white cells in a column are not allowed. So B4 is a white cell.",
      set: [[19,2]] },
    // 6
    { hint: "Suppose B2 is a white cell.\nThen B1 is a shaded cell, since four white cells in a column are not allowed.\nNow B1 and F1 can no longer connect. So B2 is a shaded cell.",
      set: [[7,1]] },
    // 7
    { hint: "Suppose C2 is a white cell.\nNow F1 and B2 can no longer connect. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 8
    { hint: "Suppose D4 is a white cell.\nThen E2, E3, E4, D5, E5 and F5 are shaded cells, since the room at E2 needs 6 shaded cells.\nNow a rule is broken at E2, E3, E4 and E5: Four shaded cells in a column are not allowed. So D4 is a shaded cell.",
      set: [[21,1]] },
    // 9
    { hint: "Suppose A5 is a shaded cell.\nThen A3, B5 and A6 are white cells, since the room at A3 already has its 1 shaded cells.\nNow F1 and A5 can no longer connect. So A5 is a white cell.",
      set: [[24,2]] },
    // 10
    { hint: "Suppose A2 is a white cell.\nThen A3 is a shaded cell, since four white cells in a column are not allowed.\nNow F1 and A3 can no longer connect. So A2 is a shaded cell.",
      set: [[6,1]] },
    // 11
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[9,2]] },
    // 12
    { hint: "Suppose C3 is a white cell.\nNow F1 and A2 can no longer connect. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 13
    { hint: "Suppose E3 is a white cell.\nNow F1 and A2 can no longer connect. So E3 is a shaded cell.",
      set: [[16,1]] },
    // 14
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[15,2]] },
    // 15
    { hint: "This room needs 3 shaded cells.",
      set: [[20,1]] },
    // 16
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[26,2]] },
    // 17
    { hint: "This room needs 2 shaded cells.",
      set: [[31,1],[32,1]] },
    // 18
    { hint: "Suppose E4 is a white cell.\nNow F1 and A2 can no longer connect. So E4 is a shaded cell.",
      set: [[22,1]] },
    // 19
    { hint: "Suppose D6 is a white cell.\nNow F1 and B6 can no longer connect. So D6 is a shaded cell.",
      set: [[33,1]] },
    // 20
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[30,2]] },
    // 21
    { hint: "Four white cells in a column are not allowed.",
      set: [[12,1]] },
    // 22
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[34,2]] },
    // 23
    { hint: "This room already has its 1 shaded cells.",
      set: [[25,2]] },
    // 24
    { hint: "Four white cells in a row are not allowed.",
      set: [[27,1]] },
    // 25
    { hint: "This room already has its 1 shaded cells.",
      set: [[35,2]] },
    // 26
    { hint: "Suppose A1 is a shaded cell.\nThen B1, D1 and E1 are white cells, since the room at A1 already has its 3 shaded cells.\nNow a rule is broken at B1, C1, D1 and E1: Four white cells in a row are not allowed. So A1 is a white cell.",
      set: [[0,2]] },
    // 27
    { hint: "Suppose D1 is a shaded cell.\nThen B1 and E1 are white cells, since the room at A1 already has its 3 shaded cells.\nNow D1 and F1 can no longer connect. So D1 is a white cell.",
      set: [[3,2]] },
    // 28
    { hint: "Four white cells in a row are not allowed.",
      set: [[1,1]] },
    // 29
    { hint: "This room already has its 3 shaded cells.",
      set: [[4,2]] },
    // 30
    { hint: "Suppose E5 is a white cell.\nThen E2 and F5 are shaded cells, since the room at E2 needs 6 shaded cells.\nNow B1 and F5 can no longer connect. So E5 is a shaded cell.",
      set: [[28,1]] },
    // 31
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[10,2]] },
    // 32
    { hint: "This room needs 6 shaded cells.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
