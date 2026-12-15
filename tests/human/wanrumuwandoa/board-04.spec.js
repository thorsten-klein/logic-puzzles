// Wanrumuwandoa, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wanrumuwandoa', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoid2FucnVtdXdhbmRvYSIsImQiOnsiciI6NywiYyI6NywiZyI6IjAxMDIwMjBiMGIwMzAzMDEwMjAyMGIwYjBiMDMwNDA0MDQwMDBiMGIwMzBhMGEwOTAwMDAwMDA3MGEwYTA5MDYwNjAwMDAwNTA1MDYwNjA2MDAwODA1MDUwNjA2MDYwODA4IiwibiI6Ii0xLC0xLDAsLTEsLTEsLTEsMSwtMSwtMSwtMSwwLC0xIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[1,2],[2,2],[8,2],[9,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[21,2],[22,2],[28,2],[29,2]] },
    // 3
    { hint: "Suppose G1 is a shaded cell.\nThen F1 and G2 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 4
    { hint: "Suppose G2 is a shaded cell.\nThen F2 and G3 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[13,2]] },
    // 5
    { hint: "Suppose A3 is a white cell.\nThen B3 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen C3 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[14,1]] },
    // 6
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 7
    { hint: "Shaded cells must never touch by a side.",
      set: [[15,2]] },
    // 8
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[0,1]] },
    // 9
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[16,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[17,2]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[23,2]] },
    // 12
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[30,1]] },
    // 13
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[37,2]] },
    // 15
    { hint: "Suppose D4 is a shaded cell.\nThen E4 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[24,2]] },
    // 16
    { hint: "Suppose G7 is a shaded cell.\nThen G6 and F7 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G7 must be a white cell.",
      set: [[48,2]] },
    // 17
    { hint: "Suppose A7 is a shaded cell.\nThen A6 and B7 are white cells, since shaded cells must never touch by a side.\nThen B6 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[42,2]] },
    // 18
    { hint: "Suppose B7 is a shaded cell.\nThen B6 and C7 are white cells, since shaded cells must never touch by a side.\nThen A6 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be a white cell.",
      set: [[43,2]] },
    // 19
    { hint: "Suppose E1 is a shaded cell.\nThen D1, F1 and E2 are white cells, since shaded cells must never touch by a side.\nThen D2 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 20
    { hint: "Suppose E2 is a shaded cell.\nThen D2, F2 and E3 are white cells, since shaded cells must never touch by a side.\nThen D1 and F1 are shaded cells, since these two rooms already share a door. A second door between them is not allowed.\nNow a rule is broken.\nThat is not possible, so E2 must be a white cell.",
      set: [[11,2]] },
    // 21
    { hint: "Suppose F4 is a shaded cell.\nThen F3, E4, G4 and F5 are white cells, since shaded cells must never touch by a side.\nThen E5 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen E6 is a white cell, since shaded cells must never touch by a side.\nThen D6, C7, D7 and E7 are white cells, since the room at D5 already has its 1 shaded cells.\nThen F6 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen G6 and F7 are white cells, since shaded cells must never touch by a side.\nThen B6 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen A6 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[26,2]] },
    // 22
    { hint: "Suppose D1 is a shaded cell.\nThen D2 is a white cell, since shaded cells must never touch by a side.\nThen E3 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen F3 and E4 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 23
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[10,1]] },
    // 24
    { hint: "Suppose D6 is a shaded cell.\nThen E6 and D7 are white cells, since shaded cells must never touch by a side.\nThen E5, C7 and E7 are white cells, since the room at D5 already has its 1 shaded cells.\nThen E4 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen E3 is a white cell, since shaded cells must never touch by a side.\nThen F3 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen F2 and G3 are white cells, since shaded cells must never touch by a side.\nThen F1 and F5 are shaded cells, since these two rooms already share a door. A second door between them is not allowed.\nThen G5 and F6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so D6 must be a white cell.",
      set: [[38,2]] },
    // 25
    { hint: "Suppose C7 is a shaded cell.\nThen D7 is a white cell, since shaded cells must never touch by a side.\nThen E5, E6 and E7 are white cells, since the room at D5 already has its 1 shaded cells.\nThen E4 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen E3 is a white cell, since shaded cells must never touch by a side.\nThen F3 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen F2 and G3 are white cells, since shaded cells must never touch by a side.\nThen F1 and F5 are shaded cells, since these two rooms already share a door. A second door between them is not allowed.\nThen G5 and F6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so C7 must be a white cell.",
      set: [[44,2]] },
    // 26
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[36,1]] },
    // 27
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 28
    { hint: "Suppose E3 is a white cell.\nThen E4 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen E5 is a white cell, since shaded cells must never touch by a side.\nThen F3 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen F2 and G3 are white cells, since shaded cells must never touch by a side.\nThen F1 and F5 are shaded cells, since these two rooms already share a door. A second door between them is not allowed.\nThen G5 and F6 are white cells, since shaded cells must never touch by a side.\nThen E6 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen E7 is a white cell, since shaded cells must never touch by a side.\nThen D7 is a white cell, since the room at D5 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a shaded cell.",
      set: [[18,1]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[19,2]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 31
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[32,1]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[33,2]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[39,2]] },
    // 34
    { hint: "This room already has its 1 shaded cells.",
      set: [[45,2],[46,2]] },
    // 35
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[40,1]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[41,2]] },
    // 37
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 38
    { hint: "Suppose G3 is a white cell.\nThen F1 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen F2 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so G3 must be a shaded cell.",
      set: [[20,1]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 40
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[34,1]] },
    // 41
    { hint: "Suppose F1 is a white cell.\nThen F2 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
