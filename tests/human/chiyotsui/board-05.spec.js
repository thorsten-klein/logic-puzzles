// Chiyotsui, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chiyotsui', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY2hpeW90c3VpIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMDcwNzA3MGMwZDBkMDAwMjA3MDcwOTBkMGQwMDAwMDIwNzA3MDkwOTA1MDAwODAyMDcwNzA3MDcwNzAwMDgwNDA3MDEwNzA3MDQwNDA0MDQwMTAxMDcwZTBlMDQwNDA0MGEwYTBlMGUwZTA0MDQwNDBhMGIwYjA2MGYwZjBmMDMiLCJuIjoiMSwwLDAsMSwwLDAsLTEsMywwLDAsMCwxLC0xLDAsMywyIn19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[33,2],[40,2],[41,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[7,2],[15,2],[23,2]] },
    // 3
    { hint: "This room needs 1 shaded cells.",
      set: [[63,1]] },
    // 4
    { hint: "This room already has its 0 shaded cells.",
      set: [[31,2],[36,2],[37,2],[38,2],[39,2],[45,2],[46,2],[47,2],[53,2],[54,2],[55,2]] },
    // 5
    { hint: "This room already has its 0 shaded cells.",
      set: [[20,2]] },
    // 6
    { hint: "This room already has its 0 shaded cells.",
      set: [[22,2],[30,2]] },
    // 7
    { hint: "This room already has its 0 shaded cells.",
      set: [[10,2],[18,2],[19,2]] },
    // 8
    { hint: "This room already has its 0 shaded cells.",
      set: [[48,2],[49,2],[56,2]] },
    // 9
    { hint: "This room already has its 0 shaded cells.",
      set: [[4,2],[5,2],[11,2],[12,2]] },
    // 10
    { hint: "Suppose B8 is a shaded cell.\nThen C8 is a white cell, since the room at B8 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B8 must be a white cell.",
      set: [[57,2]] },
    // 11
    { hint: "This room needs 1 shaded cells.",
      set: [[58,1]] },
    // 12
    { hint: "Suppose E8 is a white cell.\nThen F8 and G8 are shaded cells, since the room at E8 needs 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E8 must be a shaded cell.",
      set: [[60,1]] },
    // 13
    { hint: "Suppose D8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D8 must be a white cell.",
      set: [[59,2]] },
    // 14
    { hint: "Suppose C7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C7 must be a shaded cell.",
      set: [[50,1]] },
    // 15
    { hint: "Suppose C6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[42,2]] },
    // 16
    { hint: "Suppose F8 is a shaded cell.\nThen G8 is a white cell, since the room at E8 already has its 2 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F8 must be a white cell.",
      set: [[61,2]] },
    // 17
    { hint: "This room needs 2 shaded cells.",
      set: [[62,1]] },
    // 18
    { hint: "Suppose E7 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a shaded cell.",
      set: [[52,1]] },
    // 19
    { hint: "Suppose E6 is a shaded cell.\nThen D6 and D7 are white cells, since the room at D6 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a white cell.",
      set: [[44,2]] },
    // 20
    { hint: "Suppose D6 is a white cell.\nThen D7 is a shaded cell, since the room at D6 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a shaded cell.",
      set: [[43,1]] },
    // 21
    { hint: "This room already has its 3 shaded cells.",
      set: [[51,2]] },
    // 22
    { hint: "Suppose D5 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[35,1]] },
    // 23
    { hint: "Suppose G1 is a shaded cell.\nThen F2, G2, F3 and F4 are white cells, since the room at G1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 24
    { hint: "Suppose F2 is a shaded cell.\nThen G2, F3 and F4 are white cells, since the room at G1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[13,2]] },
    // 25
    { hint: "Suppose G2 is a shaded cell.\nThen F3 and F4 are white cells, since the room at G1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a white cell.",
      set: [[14,2]] },
    // 26
    { hint: "Suppose F3 is a shaded cell.\nThen F4 is a white cell, since the room at G1 already has its 1 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[21,2]] },
    // 27
    { hint: "This room needs 1 shaded cells.",
      set: [[29,1]] },
    // 28
    { hint: "Suppose E4 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a shaded cell.",
      set: [[28,1]] },
    // 29
    { hint: "Suppose A1 is a shaded cell.\nThen B1, C1, A2, B2, A3, B3, A4, B4, C4, D4, A5 and C5 are white cells, since the room at A1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 30
    { hint: "Suppose B1 is a shaded cell.\nThen C1, A2, B2, A3, B3, A4, B4, C4, D4, A5 and C5 are white cells, since the room at A1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 31
    { hint: "Suppose A2 is a shaded cell.\nThen C1, B2, A3, B3, A4, B4, C4, D4, A5 and C5 are white cells, since the room at A1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[8,2]] },
    // 32
    { hint: "Suppose B2 is a shaded cell.\nThen C1, A3, B3, A4, B4, C4, D4, A5 and C5 are white cells, since the room at A1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[9,2]] },
    // 33
    { hint: "Suppose A3 is a shaded cell.\nThen C1, B3, A4, B4, C4, D4, A5 and C5 are white cells, since the room at A1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[16,2]] },
    // 34
    { hint: "Suppose B3 is a shaded cell.\nThen C1, A4, B4, C4, D4, A5 and C5 are white cells, since the room at A1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be a white cell.",
      set: [[17,2]] },
    // 35
    { hint: "Suppose A4 is a shaded cell.\nThen C1, B4, C4, D4, A5 and C5 are white cells, since the room at A1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[24,2]] },
    // 36
    { hint: "Suppose B4 is a shaded cell.\nThen C1, C4, D4, A5 and C5 are white cells, since the room at A1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[25,2]] },
    // 37
    { hint: "Suppose C4 is a shaded cell.\nThen C1, D4, A5 and C5 are white cells, since the room at A1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[26,2]] },
    // 38
    { hint: "Suppose D4 is a shaded cell.\nThen C1, A5 and C5 are white cells, since the room at A1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a white cell.",
      set: [[27,2]] },
    // 39
    { hint: "Suppose A5 is a shaded cell.\nThen C1 and C5 are white cells, since the room at A1 already has its 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[32,2]] },
    // 40
    { hint: "Suppose C1 is a white cell.\nThen C5 is a shaded cell, since the room at A1 needs 3 shaded cells.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 41
    { hint: "This room already has its 3 shaded cells.",
      set: [[34,2]] },
    // 42
    { hint: "Suppose D1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
