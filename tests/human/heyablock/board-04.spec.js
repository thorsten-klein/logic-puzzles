// Heyablock, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyablock', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGV5YWJsb2NrIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMDAwMDAxMDEwMTAyMDAwMDAxMDEwMTAyMDAwMDAzMDQwNTAyMDAwMDAzMDQwNTAyMDYwNjA2MDcwNTA4MDYwNjA2MDcwNTA4IiwibiI6Ii0xLC0xLC0xLC0xLC0xLC0xLDIsLTEsMSJ9fQ',
  steps: [
    // 1
    { hint: "Suppose E5 is a shaded cell.\nThen D5 and F5 are white cells, since shaded cells of different rooms may not touch by a side.\nThen F6 is a shaded cell, since this room needs 1 shaded cell, and only these cells are left.\nThen D6 is a shaded cell, since every room has at least one shaded cell.\nThen C6 and E6 are white cells, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a white cell.",
      set: [[28,2]] },
    // 2
    { hint: "Suppose E4 is a shaded cell.\nThen D4 and F4 are white cells, since shaded cells of different rooms may not touch by a side.\nThen D3 is a shaded cell, since every room has at least one shaded cell.\nThen D2, C3 and E3 are white cells, since shaded cells of different rooms may not touch by a side.\nThen C4 is a shaded cell, since every room has at least one shaded cell.\nThen B4 and C5 are white cells, since shaded cells of different rooms may not touch by a side.\nThen D5 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 3
    { hint: "Suppose E6 is a shaded cell.\nThen D6 and F6 are white cells, since shaded cells of different rooms may not touch by a side.\nThen F5 is a shaded cell, since this room needs 1 shaded cell, and only these cells are left.\nThen D5 is a shaded cell, since every room has at least one shaded cell.\nThen D4, F4 and C5 are white cells, since shaded cells of different rooms may not touch by a side.\nThen C4 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at D4, E4 and F4: A straight white line may not cross two room borders. This cell must be shaded to break it.\nThat is not possible, so E6 must be a white cell.",
      set: [[34,2]] },
    // 4
    { hint: "Every room has at least one shaded cell.",
      set: [[16,1]] },
    // 5
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[10,2]] },
    // 6
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[15,2]] },
    // 7
    { hint: "Every room has at least one shaded cell.",
      set: [[21,1]] },
    // 8
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[17,2]] },
    // 9
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[20,2]] },
    // 10
    { hint: "Every room has at least one shaded cell.",
      set: [[14,1]] },
    // 11
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[8,2]] },
    // 12
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[13,2]] },
    // 13
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[27,2]] },
    // 14
    { hint: "Every room has at least one shaded cell.",
      set: [[33,1]] },
    // 15
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[32,2]] },
    // 16
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[26,1]] },
    // 17
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[29,1]] },
    // 18
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[35,2]] },
    // 19
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[23,2]] },
    // 20
    { hint: "Suppose D2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 21
    { hint: "Suppose F2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[11,2]] },
    // 22
    { hint: "Every room has at least one shaded cell.",
      set: [[5,1]] },
    // 23
    { hint: "Shaded cells of different rooms may not touch by a side.",
      set: [[4,2]] },
    // 24
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[7,1]] },
    // 25
    { hint: "Suppose A1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 26
    { hint: "Suppose A2 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a white cell.",
      set: [[6,2]] },
    // 27
    { hint: "Suppose A3 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 28
    { hint: "Suppose C1 is a shaded cell.\nThen B1 is a white cell, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 29
    { hint: "Every room has at least one shaded cell.",
      set: [[3,1]] },
    // 30
    { hint: "Suppose B1 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 31
    { hint: "Suppose A4 is a shaded cell.\nThen A5 is a white cell, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 32
    { hint: "Suppose B4 is a shaded cell.\nThen B5 is a white cell, since shaded cells of different rooms may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[19,2]] },
    // 33
    { hint: "Suppose A5 is a shaded cell.\nThen B5, A6 and B6 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 34
    { hint: "Suppose A6 is a shaded cell.\nThen B5 and B6 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 35
    { hint: "Suppose B5 is a white cell.\nThen B6 is a shaded cell, since this room needs 2 shaded cells, and only these cells are left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be a shaded cell.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
