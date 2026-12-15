// Wanrumuwandoa, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('wanrumuwandoa', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoid2FucnVtdXdhbmRvYSIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjA2MDYwNjBlMDkwOTA5MDkwZTBlMDYwZTBlMDcwOTA5MDQwZTBlMGUwZTAwMDAwOTA0MDQwNDBlMGUwMjAwMDAwNDA0MGMwYzBlMDIwMDA1MGQwYjBjMDEwZTBlMDUwNTBkMGIwYzAxMGYwMzAzMDUwZDBkMGEwODA4MDMwNTA1IiwibiI6Ii0xLC0xLC0xLDEsMiwtMSwtMSwtMSwtMSwtMSwtMSwtMSwtMSwyLDEsMSJ9fQ',
  steps: [
    // 1
    { hint: "This room needs 1 shaded cells.",
      set: [[52,1]] },
    // 2
    { hint: "Shaded cells must never touch by a side.",
      set: [[44,2]] },
    // 3
    { hint: "Shaded cells must never touch by a side.",
      set: [[51,2]] },
    // 4
    { hint: "Shaded cells must never touch by a side.",
      set: [[53,2]] },
    // 5
    { hint: "Shaded cells must never touch by a side.",
      set: [[60,2]] },
    // 6
    { hint: "Suppose H8 is a shaded cell.\nThen H7 and G8 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H8 must be a white cell.",
      set: [[63,2]] },
    // 7
    { hint: "Suppose G8 is a shaded cell.\nThen G7 and F8 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at F7: This room already has its 1 shaded cells.\nThat is not possible, so G8 must be a white cell.",
      set: [[62,2]] },
    // 8
    { hint: "Suppose B1 is a shaded cell.\nThen A1, C1 and B2 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 9
    { hint: "Suppose C1 is a shaded cell.\nThen D1 and C2 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 10
    { hint: "Suppose F1 is a shaded cell.\nThen E1, G1 and F2 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 11
    { hint: "Suppose G1 is a shaded cell.\nThen H1 and G2 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 12
    { hint: "Suppose H2 is a shaded cell.\nThen H1, G2 and H3 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H2 must be a white cell.",
      set: [[15,2]] },
    // 13
    { hint: "Suppose A4 is a shaded cell.\nThen A3, B4 and A5 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[24,2]] },
    // 14
    { hint: "Suppose B4 is a shaded cell.\nThen B3, C4 and B5 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[25,2]] },
    // 15
    { hint: "Suppose H6 is a shaded cell.\nThen H5, G6 and H7 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H6 must be a white cell.",
      set: [[47,2]] },
    // 16
    { hint: "Suppose G3 is a shaded cell.\nThen G2, F3, H3 and G4 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a white cell.",
      set: [[22,2]] },
    // 17
    { hint: "Suppose G4 is a shaded cell.\nThen F4, H4 and G5 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a white cell.",
      set: [[30,2]] },
    // 18
    { hint: "Suppose G6 is a shaded cell.\nThen G5, F6 and G7 are white cells, since shaded cells must never touch by a side.\nThen F8 is a shaded cell, since the room at F7 needs 1 shaded cells.\nThen H7 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a white cell.",
      set: [[46,2]] },
    // 19
    { hint: "Suppose G7 is a white cell.\nThen F8 is a shaded cell, since the room at F7 needs 1 shaded cells.\nNow a rule is broken.\nThat is not possible, so G7 must be a shaded cell.",
      set: [[54,1]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[55,2]] },
    // 21
    { hint: "This room already has its 1 shaded cells.",
      set: [[61,2]] },
    // 22
    { hint: "Suppose A7 is a shaded cell.\nThen A6, B7 and A8 are white cells, since shaded cells must never touch by a side.\nThen B8 is a shaded cell, since the room at A6 needs 2 shaded cells.\nThen C8 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be a white cell.",
      set: [[48,2]] },
    // 23
    { hint: "Suppose A6 is a white cell.\nThen A8 and B8 are shaded cells, since the room at A6 needs 2 shaded cells.\nThen B7 is a white cell, since shaded cells must never touch by a side.\nNow a rule is broken at A8 and B8: Shaded cells must never touch by a side.\nThat is not possible, so A6 must be a shaded cell.",
      set: [[40,1]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[32,2]] },
    // 25
    { hint: "Shaded cells must never touch by a side.",
      set: [[41,2]] },
    // 26
    { hint: "Suppose A8 is a shaded cell.\nThen B8 is a white cell, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be a white cell.",
      set: [[56,2]] },
    // 27
    { hint: "This room needs 2 shaded cells.",
      set: [[57,1]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[49,2]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[58,2]] },
    // 30
    { hint: "Suppose C5 is a shaded cell.\nThen C4, B5, D5 and C6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken at A3: This room already has its 2 shaded cells.\nThat is not possible, so C5 must be a white cell.",
      set: [[34,2]] },
    // 31
    { hint: "Suppose C6 is a shaded cell.\nThen D6 and C7 are white cells, since shaded cells must never touch by a side.\nThen D5 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen D4 and E5 are white cells, since shaded cells must never touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[42,2]] },
    // 32
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[50,1]] },
    // 33
    { hint: "Suppose D8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a white cell.",
      set: [[59,2]] },
    // 34
    { hint: "Suppose D3 is a shaded cell.\nThen D2, C3, E3 and D4 are white cells, since shaded cells must never touch by a side.\nThen D1, A2, B2, E2, B3, E4, E5 and F6 are white cells, since the room at D1 already has its 1 shaded cells.\nNow a rule is broken.\nThat is not possible, so D3 must be a white cell.",
      set: [[19,2]] },
    // 35
    { hint: "Suppose D1 is a white cell.\nThen B2 is a shaded cell, since these two rooms already share a door. A second door between them is not allowed.\nThen A2, C2 and B3 are white cells, since shaded cells must never touch by a side.\nThen D2, E2, C3, E3, D4, E4, E5 and F6 are white cells, since the room at D1 already has its 1 shaded cells.\nNow a rule is broken.\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[4,2]] },
    // 37
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 38
    { hint: "This room already has its 1 shaded cells.",
      set: [[8,2],[9,2],[12,2],[17,2],[18,2],[20,2],[27,2],[28,2],[36,2],[45,2]] },
    // 39
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[0,1]] },
    // 40
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[10,1]] },
    // 41
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[16,1]] },
    // 42
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[26,1]] },
    // 43
    { hint: "This room already has its 2 shaded cells.",
      set: [[33,2]] },
    // 44
    { hint: "Suppose D5 is a white cell.\nNow a rule is broken.\nThat is not possible, so D5 must be a shaded cell.",
      set: [[35,1]] },
    // 45
    { hint: "Shaded cells must never touch by a side.",
      set: [[43,2]] },
    // 46
    { hint: "Suppose F5 is a white cell.\nNow a rule is broken.\nThat is not possible, so F5 must be a shaded cell.",
      set: [[37,1]] },
    // 47
    { hint: "Shaded cells must never touch by a side.",
      set: [[29,2]] },
    // 48
    { hint: "Shaded cells must never touch by a side.",
      set: [[38,2]] },
    // 49
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[21,1]] },
    // 50
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 51
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[14,1]] },
    // 52
    { hint: "These two rooms already share a door. A second door between them is not allowed.",
      set: [[39,1]] },
    // 53
    { hint: "Shaded cells must never touch by a side.",
      set: [[31,2]] },
    // 54
    { hint: "Suppose H1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 55
    { hint: "Suppose H3 is a white cell.\nNow a rule is broken.\nThat is not possible, so H3 must be a shaded cell.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
