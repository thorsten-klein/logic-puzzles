// Wanrumuwandoa, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wanrumuwandoa', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoid2FucnVtdXdhbmRvYSIsImQiOnsiciI6NywiYyI6NywiZyI6IjAwMDAwMDBiMGIwMTAxMDAwMDAwMGIwYjBiMGIwMjA1MGEwYTBiMGIwYjAyMDUwNDBhMDcwNjBiMDIwNTA0MDQwNzAzMGIwMjA5MDQwNDA0MDMwMzAyMDkwODA4MDgwMzAzIiwibiI6IjAsLTEsMCwxLDEsLTEsMCwtMSwtMSwtMSwtMSwzIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[0,2],[1,2],[2,2],[7,2],[8,2],[9,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[14,2],[21,2],[28,2],[35,2],[42,2]] },
    // 3
    { hint: "This room already has its 0 shaded cells.",
      set: [[26,2]] },
    // 4
    { hint: "Suppose G4 is a shaded cell.\nThen G3 and G5 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a white cell.",
      set: [[27,2]] },
    // 5
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[19,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 8
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 9
    { hint: "Suppose G2 is a shaded cell.\nThen G1 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 10
    { hint: "Suppose B3 is a white cell.\nThen B4 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen C4 and B5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B3 must be a shaded cell.",
      set: [[15,1]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 13
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[29,1]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[36,2]] },
    // 16
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[43,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[44,2]] },
    // 18
    { hint: "Suppose D7 is a shaded cell.\nThen D6 and E7 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a white cell.",
      set: [[45,2]] },
    // 19
    { hint: "Suppose E2 is a shaded cell.\nThen E1 and D2 are white cells, since shaded cells must never touch by a side.\nThen D1 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen G5 is a white cell, since the room at D1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[11,2]] },
    // 20
    { hint: "Suppose C4 is a shaded cell.\nThen D4 is a white cell, since shaded cells must never touch by a side.\nThen D5, C6, D6 and E6 are white cells, since the room at C4 already has its 1 shaded cells.\nNow a rule is broken.\nThat is not possible, so C4 must be a white cell.",
      set: [[23,2]] },
    // 21
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[24,1]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 25
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[10,1]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[3,2]] },
    // 27
    { hint: "Suppose E1 is a shaded cell.\nThen F1 is a white cell, since shaded cells must never touch by a side.\nThen G5 is a white cell, since the room at D1 already has its 3 shaded cells.\nThen G1 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 28
    { hint: "This room needs 3 shaded cells.",
      set: [[34,1]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[41,2]] },
    // 31
    { hint: "Suppose F1 is a white cell.\nNow a rule is broken.\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[6,2]] },
    // 33
    { hint: "Suppose F6 is a shaded cell.\nThen E6 and F7 are white cells, since shaded cells must never touch by a side.\nThen G7 is a white cell, since the room at F5 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[40,2]] },
    // 34
    { hint: "Suppose E5 is a white cell.\nThen E6 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen D6 and E7 are white cells, since shaded cells must never touch by a side.\nThen C6 is a white cell, since the room at C4 already has its 1 shaded cells.\nNow a rule is broken.\nThat is not possible, so E5 must be a shaded cell.",
      set: [[32,1]] },
    // 35
    { hint: "Shaded cells must never touch by a side.",
      set: [[39,2]] },
    // 36
    { hint: "Suppose E7 is a white cell.\nThen C6 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen D6 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so E7 must be a shaded cell.",
      set: [[46,1]] },
    // 37
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 38
    { hint: "This room needs 1 shaded cells.",
      set: [[48,1]] },
    // 39
    { hint: "Suppose C6 is a white cell.\nThen D6 is a shaded cell, since the room at C4 needs 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a shaded cell.",
      set: [[37,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
