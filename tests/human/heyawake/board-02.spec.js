// Heyawake, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyawake', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGV5YXdha2UiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMDAwMDEwMjAyMDMwMDAwMDEwMjAyMDMwNDA0MDUwMjAyMDYwNzA3MDUwODA4MDYwOTBhMGIwYjBiMGIwOTBhMGMwZDBlMGUiLCJuIjoiLTEsLTEsLTEsLTEsLTEsLTEsLTEsLTEsLTEsLTEsLTEsMCwwLC0xLC0xIn19',
  steps: [
    // 1
    { hint: "This room has a 0. All its cells stay white.",
      set: [[26,2],[27,2],[28,2],[29,2]] },
    // 2
    { hint: "This room has a 0. All its cells stay white.",
      set: [[32,2]] },
    // 3
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[20,1]] },
    // 4
    { hint: "Shaded cells may not touch by a side.",
      set: [[14,2]] },
    // 5
    { hint: "Shaded cells may not touch by a side.",
      set: [[19,2]] },
    // 6
    { hint: "Shaded cells may not touch by a side.",
      set: [[21,2]] },
    // 7
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[15,1]] },
    // 8
    { hint: "Shaded cells may not touch by a side.",
      set: [[9,2]] },
    // 9
    { hint: "Shaded cells may not touch by a side.",
      set: [[16,2]] },
    // 10
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[33,1]] },
    // 11
    { hint: "Shaded cells may not touch by a side.",
      set: [[34,2]] },
    // 12
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[22,1]] },
    // 13
    { hint: "Shaded cells may not touch by a side.",
      set: [[23,2]] },
    // 14
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[35,1]] },
    // 15
    { hint: "Suppose E2 is a shaded cell.\nThen E1 and F2 are white cells, since shaded cells may not touch by a side.\nThen F3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a white cell.",
      set: [[10,2]] },
    // 16
    { hint: "Suppose B2 is a white cell.\nThen C2 and B3 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C1 and A3 are white cells, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
    // 17
    { hint: "Shaded cells may not touch by a side.",
      set: [[1,2]] },
    // 18
    { hint: "Shaded cells may not touch by a side.",
      set: [[6,2]] },
    // 19
    { hint: "Shaded cells may not touch by a side.",
      set: [[8,2]] },
    // 20
    { hint: "Shaded cells may not touch by a side.",
      set: [[13,2]] },
    // 21
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[11,1]] },
    // 22
    { hint: "Shaded cells may not touch by a side.",
      set: [[5,2]] },
    // 23
    { hint: "Shaded cells may not touch by a side.",
      set: [[17,2]] },
    // 24
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[25,1]] },
    // 25
    { hint: "Shaded cells may not touch by a side.",
      set: [[24,2]] },
    // 26
    { hint: "Shaded cells may not touch by a side.",
      set: [[31,2]] },
    // 27
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[30,1]] },
    // 28
    { hint: "Suppose A3 is a white cell.\nThen A4 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[12,1]] },
    // 29
    { hint: "Shaded cells may not touch by a side.",
      set: [[18,2]] },
    // 30
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 31
    { hint: "Suppose C1 is a shaded cell.\nThen D1 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 32
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
