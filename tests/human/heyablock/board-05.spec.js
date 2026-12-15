// Heyablock, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyablock', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGV5YWJsb2NrIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAwMDEwMjAyMDAwMDAwMDEwMjAyMDMwMzA0MDEwNTA1MDMwMzA0MDYwNTA1MDcwODA0MDYwNTA1MDcwODA5MDkwNTA1IiwibiI6IjIsLTEsLTEsLTEsLTEsLTEsLTEsLTEsLTEsLTEifX0',
  steps: [
    // 1
    { hint: "Suppose A4 is a shaded cell.\nThen A5 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen A6 is a shaded cell, since every room has at least one shaded cell.\nThen B6 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen B5 is a shaded cell, since every room has at least one shaded cell.\nThen B4 and C5 are white cells, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 2
    { hint: "Suppose C6 is a shaded cell.\nThen C5 and B6 are white cells, since shaded cells of different rooms may not touch by a side.\nThen B5 is a shaded cell, since every room has at least one shaded cell.\nThen B4 and A5 are white cells, since shaded cells of different rooms may not touch by a side.\nThen A6 is a shaded cell, since every room has at least one shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[32,2]] },
    // 3
    { hint: "Every room has at least one shaded cell.",
      set: [[33,1]] },
    // 4
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[27,2]] },
    // 5
    { hint: "Every room has at least one shaded cell.",
      set: [[21,1]] },
    // 6
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[15,2]] },
    // 7
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[20,2]] },
    // 8
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[22,2]] },
    // 9
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[34,2]] },
    // 10
    { hint: "Suppose A5 is a shaded cell.\nThen B5 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen C5 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B6 is a shaded cell, since every room has at least one shaded cell.\nThen A6 is a white cell, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 11
    { hint: "Every room has at least one shaded cell.",
      set: [[30,1]] },
    // 12
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[31,2]] },
    // 13
    { hint: "Every room has at least one shaded cell.",
      set: [[25,1]] },
    // 14
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[19,2]] },
    // 15
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[26,2]] },
    // 16
    { hint: "Every room has at least one shaded cell.",
      set: [[14,1]] },
    // 17
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[8,2]] },
    // 18
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[13,2]] },
    // 19
    { hint: "Every room has at least one shaded cell.",
      set: [[12,1]] },
    // 20
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[6,2]] },
    // 21
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[28,1]] },
    // 22
    { hint: "Suppose B2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be a white cell.",
      set: [[7,2]] },
    // 23
    { hint: "Suppose F4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[23,2]] },
    // 24
    { hint: "Suppose F5 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be a white cell.",
      set: [[29,2]] },
    // 25
    { hint: "Suppose F6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be a white cell.",
      set: [[35,2]] },
    // 26
    { hint: "Suppose F3 is a shaded cell.\nThen F2 is a white cell, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 27
    { hint: "Suppose E3 is a shaded cell.\nThen E2 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen D2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be a white cell.",
      set: [[16,2]] },
    // 28
    { hint: "Suppose C1 is a shaded cell.\nThen D1 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen D2 is a shaded cell, since every room has at least one shaded cell.\nThen E2 is a white cell, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 29
    { hint: "This room needs 2 shaded cells, and only these cells are left.",
      set: [[0,1],[1,1]] },
    // 30
    { hint: "Suppose D1 is a white cell.\nThen D2 is a shaded cell, since every room has at least one shaded cell.\nThen E2 is a white cell, since shaded cells of different rooms may not touch by a side.\nThen E1 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 31
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[4,2]] },
    // 32
    { hint: "Suppose D2 is a shaded cell.\nThen E2 is a white cell, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 33
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
