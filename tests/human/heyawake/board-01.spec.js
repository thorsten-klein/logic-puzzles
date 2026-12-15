// Heyawake, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyawake', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGV5YXdha2UiLCJkIjp7InIiOjUsImMiOjUsImciOiIwMDAwMDAwMTAyMDAwMDAwMDEwMjAwMDAwMDAzMDQwNTA2MDcwMzA0MDUwNjA3MDgwNCIsIm4iOiIxLC0xLDAsLTEsLTEsLTEsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "This room has a 0. All its cells stay white.",
      set: [[4,2],[9,2]] },
    // 2
    { hint: "Suppose A1 is a shaded cell.\nThen B1, C1, A2, B2, C2, A3, B3 and C3 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen D1 and D2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at D1 and D2: Shaded cells may not touch by a side.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 3
    { hint: "Suppose B1 is a shaded cell.\nThen C1, A2, B2, C2, A3, B3 and C3 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen D1 and D2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at D1 and D2: Shaded cells may not touch by a side.\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 4
    { hint: "Suppose A2 is a shaded cell.\nThen C1, B2, C2, A3, B3 and C3 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen D1 and D2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at D1 and D2: Shaded cells may not touch by a side.\nThat is not possible, so A2 must be a white cell.",
      set: [[5,2]] },
    // 5
    { hint: "Suppose B2 is a shaded cell.\nThen C1, C2, A3, B3 and C3 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen D1 and D2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at D1 and D2: Shaded cells may not touch by a side.\nThat is not possible, so B2 must be a white cell.",
      set: [[6,2]] },
    // 6
    { hint: "Suppose A3 is a shaded cell.\nThen C1, C2, B3 and C3 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen A4 is a white cell, since shaded cells may not touch by a side.\nThen D1 and D2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at D1 and D2: Shaded cells may not touch by a side.\nThat is not possible, so A3 must be a white cell.",
      set: [[10,2]] },
    // 7
    { hint: "Suppose B3 is a shaded cell.\nThen C1, C2 and C3 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen B4 is a white cell, since shaded cells may not touch by a side.\nThen D1 and D2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at D1 and D2: Shaded cells may not touch by a side.\nThat is not possible, so B3 must be a white cell.",
      set: [[11,2]] },
    // 8
    { hint: "Suppose C3 is a shaded cell.\nThen C1 and C2 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen D3 and C4 are white cells, since shaded cells may not touch by a side.\nThen D1 and D2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at D1 and D2: Shaded cells may not touch by a side.\nThat is not possible, so C3 must be a white cell.",
      set: [[12,2]] },
    // 9
    { hint: "Suppose C1 is a shaded cell.\nThen C2 is a white cell, since this room already has its 1 shaded cell. The rest stay white.\nThen D1 is a white cell, since shaded cells may not touch by a side.\nThen D2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D3 is a white cell, since shaded cells may not touch by a side.\nThen E3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E4 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 10
    { hint: "This room needs 1 shaded cell, and only these cells are left.",
      set: [[7,1]] },
    // 11
    { hint: "Shaded cells may not touch by a side.",
      set: [[8,2]] },
    // 12
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[3,1]] },
    // 13
    { hint: "Suppose E4 is a shaded cell.\nThen E3, D4 and E5 are white cells, since shaded cells may not touch by a side.\nThen D3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[19,2]] },
    // 14
    { hint: "Suppose C5 is a shaded cell.\nThen C4, B5 and D5 are white cells, since shaded cells may not touch by a side.\nThen D4 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D3 is a white cell, since shaded cells may not touch by a side.\nThen E3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[22,2]] },
    // 15
    { hint: "Suppose A4 is a shaded cell.\nThen B4 and A5 are white cells, since shaded cells may not touch by a side.\nThen B5 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[15,2]] },
    // 16
    { hint: "Suppose B4 is a shaded cell.\nThen C4 and B5 are white cells, since shaded cells may not touch by a side.\nThen D4, A5 and D5 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D3 is a white cell, since shaded cells may not touch by a side.\nNow a rule is broken at D4 and D5: Shaded cells may not touch by a side.\nThat is not possible, so B4 must be a white cell.",
      set: [[16,2]] },
    // 17
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[17,1]] },
    // 18
    { hint: "Shaded cells may not touch by a side.",
      set: [[18,2]] },
    // 19
    { hint: "Suppose D5 is a white cell.\nThen B5, E5 and D3 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E3 and A5 are white cells, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5 must be a shaded cell.",
      set: [[23,1]] },
    // 20
    { hint: "Shaded cells may not touch by a side.",
      set: [[24,2]] },
    // 21
    { hint: "Suppose D3 is a shaded cell.\nThen E3 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[13,2]] },
    // 22
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[14,1]] },
    // 23
    { hint: "Suppose A5 is a white cell.\nThen B5 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a shaded cell.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
