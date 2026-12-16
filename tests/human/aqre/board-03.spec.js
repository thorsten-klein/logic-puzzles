// Aqre, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('aqre', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXFyZSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAyMDIwMDAwMDAwMDAyMDIwMDAwMDAwMDAyMDIwMjAzMDMwMzAyMDQwNDA0MDQwMTAyMDIwNTA1MDEwMTA2MDIwNTA1MDEwMSIsIm4iOiIzLC0xLDksMywzLDAsLTEifX0',
  steps: [
    // 1
    { hint: "This room needs 3 shaded cells.",
      set: [[15,1],[16,1],[17,1]] },
    // 2
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[14,2]] },
    // 3
    { hint: "This room already has its 0 shaded cells.",
      set: [[26,2],[27,2],[32,2],[33,2]] },
    // 4
    { hint: "Four white cells in a column are not allowed.",
      set: [[20,1]] },
    // 5
    { hint: "Suppose B1 is a white cell.\nThen A1, A2, B2, A3, B3, A4, A5, B5 and B6 are shaded cells, since the room at A1 needs 9 shaded cells.\nNow a rule is broken at A1, A2, A3 and A4: Four shaded cells in a column are not allowed.\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 6
    { hint: "Suppose B2 is a white cell.\nThen A1, A2, A3, B3, A4, A5, B5 and B6 are shaded cells, since the room at A1 needs 9 shaded cells.\nNow a rule is broken at A1, A2, A3 and A4: Four shaded cells in a column are not allowed.\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
    // 7
    { hint: "Suppose E4 is a white cell.\nThen B4 and D4 are shaded cells, since the room at B4 needs 3 shaded cells.\nThen B3 is a white cell, since four shaded cells in a column are not allowed.\nThen A4 is a white cell, since four shaded cells in a row are not allowed.\nNow a rule is broken at A1: This room already has its 9 shaded cells.\nThat is not possible, so E4 must be a shaded cell.",
      set: [[22,1]] },
    // 8
    { hint: "Suppose F6 is a white cell.\nThen E6 is a shaded cell, since four white cells in a row are not allowed.\nThen E5 is a white cell, since four shaded cells in a column are not allowed.\nThen B5 and F5 are shaded cells, since four white cells in a row are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a shaded cell.",
      set: [[35,1]] },
    // 9
    { hint: "Suppose E5 is a white cell.\nThen B5 and F5 are shaded cells, since four white cells in a row are not allowed.\nThen F4 is a white cell, since four shaded cells in a column are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[28,1]] },
    // 10
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[10,2]] },
    // 11
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[34,2]] },
    // 12
    { hint: "Four white cells in a row are not allowed.",
      set: [[31,1]] },
    // 13
    { hint: "Suppose F5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 14
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[23,2]] },
    // 15
    { hint: "Suppose B3 is a white cell.\nThen A1, A2, A3, A4, A5 and B5 are shaded cells, since the room at A1 needs 9 shaded cells.\nNow a rule is broken at A1, A2, A3 and A4: Four shaded cells in a column are not allowed.\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 16
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[19,2]] },
    // 17
    { hint: "This room needs 3 shaded cells.",
      set: [[21,1]] },
    // 18
    { hint: "Suppose A1 is a white cell.\nThen A2, A3, A4, A5 and B5 are shaded cells, since the room at A1 needs 9 shaded cells.\nNow a rule is broken at A2, A3, A4 and A5: Four shaded cells in a column are not allowed.\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 19
    { hint: "Suppose D1 is a shaded cell.\nThen C1 is a white cell, since four shaded cells in a row are not allowed.\nThen D2 is a white cell, since four shaded cells in a column are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 20
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 21
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
    // 22
    { hint: "Four shaded cells in a row are not allowed.",
      set: [[6,2]] },
    // 23
    { hint: "This room needs 9 shaded cells.",
      set: [[12,1],[18,1],[24,1],[25,1]] },
    // 24
    { hint: "Four shaded cells in a column are not allowed.",
      set: [[30,2]] },
    // 25
    { hint: "Suppose E1 is a shaded cell.\nThen C1, F1 and F2 are white cells, since the room at C1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 26
    { hint: "Suppose C1 is a white cell.\nThen F1 is a shaded cell, since four white cells in a row are not allowed.\nThen F2 is a white cell, since the room at C1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
