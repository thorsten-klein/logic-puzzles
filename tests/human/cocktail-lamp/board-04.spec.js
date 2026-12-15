// Cocktail Lamp, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('cocktail-lamp', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY29ja3RhaWwtbGFtcCIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA0MDQwNDAxMDEwMTA0MDQwMjAyMDcwMTA4MDgwMzAzMDcwNzA4MDgwMzAzMDcwMDA4MDMwMzAzMDcwNTA4MDMwMzA2MDYwNSIsIm4iOiItMSwwLC0xLDAsMCwxLDAsNCwxIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[3,2],[4,2],[5,2],[11,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[14,2],[15,2],[20,2],[21,2],[25,2],[26,2],[27,2],[31,2],[32,2]] },
    // 3
    { hint: "This room already has its 0 shaded cells.",
      set: [[0,2],[1,2],[2,2],[6,2],[7,2]] },
    // 4
    { hint: "This room already has its 0 shaded cells.",
      set: [[33,2],[34,2]] },
    // 5
    { hint: "Suppose F4 is a shaded cell.\nThen F3, E4 and F5 are white cells, since cells next to each other across a room border are never both shaded.\nThen F6 is a shaded cell, since the room at F5 needs 1 shaded cells.\nNow a rule is broken at E2: This room already has its 4 shaded cells.\nThat is not possible, so F4 must be a white cell.",
      set: [[23,2]] },
    // 6
    { hint: "Suppose E3 is a white cell.\nThen E2, F3, E4 and E5 are shaded cells, since the room at E2 needs 4 shaded cells.\nThen D2 and F5 are white cells, since cells next to each other across a room border are never both shaded.\nThen F6 is a shaded cell, since the room at F5 needs 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[16,1]] },
    // 7
    { hint: "Suppose A3 is a shaded cell.\nThen B3, A4, B4, A5 and A6 are white cells, since the room at A3 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 8
    { hint: "Suppose A4 is a shaded cell.\nThen B3, B4, A5 and A6 are white cells, since the room at A3 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 9
    { hint: "Suppose B4 is a shaded cell.\nThen B3, A5 and A6 are white cells, since the room at A3 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[19,2]] },
    // 10
    { hint: "Suppose A5 is a shaded cell.\nThen B3 and A6 are white cells, since the room at A3 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 11
    { hint: "Suppose B3 is a white cell.\nThen A6 is a shaded cell, since the room at A3 needs 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a shaded cell.",
      set: [[13,1]] },
    // 12
    { hint: "This room already has its 1 shaded cells.",
      set: [[30,2]] },
    // 13
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 14
    { hint: "Suppose D2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
    // 15
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[10,2]] },
    // 16
    { hint: "This room needs 4 shaded cells.",
      set: [[17,1],[22,1],[28,1]] },
    // 17
    { hint: "Cells next to each other across a room border are never both shaded.",
      set: [[29,2]] },
    // 18
    { hint: "This room needs 1 shaded cells.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
