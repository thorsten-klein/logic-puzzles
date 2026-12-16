// Chocona, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chocona', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY2hvY29uYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA2MDMwMzAxMDEwMTA2MDMwMzAxMDQwNDA2MDMwMjAyMDQwNDA2MDAwMDAwMDQwNDA2MDAwMDAwMDQwNDAwMDAwMDAwMDUwNSIsIm4iOiI5LDAsLTEsNCw1LDAsMiJ9fQ',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[3,2],[4,2],[5,2],[9,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[34,2],[35,2]] },
    // 3
    { hint: "Suppose B1 is a white cell.\nThen C1, B2, C2 and B3 are shaded cells, since the room at B1 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 4
    { hint: "Suppose C1 is a white cell.\nThen B2, C2 and B3 are shaded cells, since the room at B1 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 5
    { hint: "Suppose B2 is a white cell.\nThen C2 and B3 are shaded cells, since the room at B1 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
    // 6
    { hint: "Suppose C2 is a white cell.\nThen B3 is a shaded cell, since the room at B1 needs 4 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 7
    { hint: "This room already has its 4 shaded cells.",
      set: [[13,2]] },
    // 8
    { hint: "Suppose C3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[14,2]] },
    // 9
    { hint: "Suppose B4 is a white cell.\nThen C4, D4, B5, C5, D5, A6, B6, C6 and D6 are shaded cells, since the room at B4 needs 9 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 10
    { hint: "Suppose C4 is a white cell.\nThen D4, B5, C5, D5, A6, B6, C6 and D6 are shaded cells, since the room at B4 needs 9 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
    // 11
    { hint: "Suppose D4 is a white cell.\nThen B5, C5, D5, A6, B6, C6 and D6 are shaded cells, since the room at B4 needs 9 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a shaded cell.",
      set: [[21,1]] },
    // 12
    { hint: "Suppose D3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[15,2]] },
    // 13
    { hint: "Suppose B5 is a white cell.\nThen C5, D5, A6, B6, C6 and D6 are shaded cells, since the room at B4 needs 9 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
    // 14
    { hint: "Suppose C5 is a white cell.\nThen D5, A6, B6, C6 and D6 are shaded cells, since the room at B4 needs 9 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a shaded cell.",
      set: [[26,1]] },
    // 15
    { hint: "Suppose D5 is a white cell.\nThen A6, B6, C6 and D6 are shaded cells, since the room at B4 needs 9 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[27,1]] },
    // 16
    { hint: "Suppose B6 is a white cell.\nThen A6, C6 and D6 are shaded cells, since the room at B4 needs 9 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a shaded cell.",
      set: [[31,1]] },
    // 17
    { hint: "Suppose E4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 18
    { hint: "Suppose E5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[28,2]] },
    // 19
    { hint: "Suppose C6 is a white cell.\nThen A6 and D6 are shaded cells, since the room at B4 needs 9 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
    // 20
    { hint: "Suppose A6 is a shaded cell.\nThen D6 is a white cell, since the room at B4 already has its 9 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 21
    { hint: "This room needs 9 shaded cells.",
      set: [[33,1]] },
    // 22
    { hint: "Suppose A4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 23
    { hint: "Suppose A5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 24
    { hint: "Suppose A1 is a white cell.\nThen A2 and A3 are shaded cells, since the room at A1 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 25
    { hint: "Suppose A2 is a white cell.\nThen A3 is a shaded cell, since the room at A1 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 26
    { hint: "This room already has its 2 shaded cells.",
      set: [[12,2]] },
    // 27
    { hint: "Suppose E2 is a white cell.\nThen F2, E3, F3, F4 and F5 are shaded cells, since the room at E2 needs 5 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a shaded cell.",
      set: [[10,1]] },
    // 28
    { hint: "Suppose F2 is a white cell.\nThen E3, F3, F4 and F5 are shaded cells, since the room at E2 needs 5 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a shaded cell.",
      set: [[11,1]] },
    // 29
    { hint: "Suppose E3 is a white cell.\nThen F3, F4 and F5 are shaded cells, since the room at E2 needs 5 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[16,1]] },
    // 30
    { hint: "Suppose F3 is a white cell.\nThen F4 and F5 are shaded cells, since the room at E2 needs 5 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a shaded cell.",
      set: [[17,1]] },
    // 31
    { hint: "Suppose F4 is a shaded cell.\nThen F5 is a white cell, since the room at E2 already has its 5 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[23,2]] },
    // 32
    { hint: "This room needs 5 shaded cells.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
