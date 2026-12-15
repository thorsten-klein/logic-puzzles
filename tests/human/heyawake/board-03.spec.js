// Heyawake, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyawake', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaGV5YXdha2UiLCJkIjp7InIiOjgsImMiOjgsImciOiIwMDAwMDAwMDAxMDEwMTAyMDMwMzAzMDQwMTAxMDEwMjAzMDMwMzA0MDEwMTAxMDIwNTA1MDYwNjAxMDEwMTA3MDUwNTA2MDYwODA4MDgwNzA5MDkwOTA5MGEwYjBiMDcwYzBjMGQwZTBhMGIwYjA3MGMwYzBkMGUwYTBmMGYwZiIsIm4iOiIwLDQsLTEsLTEsMCwtMSwtMSwtMSwxLC0xLC0xLDEsMCwtMSwtMSwtMSJ9fQ',
  steps: [
    // 1
    { hint: "This room has a 0. All its cells stay white.",
      set: [[0,2],[1,2],[2,2],[3,2]] },
    // 2
    { hint: "This room has a 0. All its cells stay white.",
      set: [[11,2],[19,2]] },
    // 3
    { hint: "This room has a 0. All its cells stay white.",
      set: [[48,2],[49,2],[56,2],[57,2]] },
    // 4
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[27,1]] },
    // 5
    { hint: "Shaded cells may not touch by a side.",
      set: [[26,2]] },
    // 6
    { hint: "Shaded cells may not touch by a side.",
      set: [[28,2]] },
    // 7
    { hint: "Shaded cells may not touch by a side.",
      set: [[35,2]] },
    // 8
    { hint: "Suppose A4 is a shaded cell.\nThen A3, B4 and A5 are white cells, since shaded cells may not touch by a side.\nThen A6 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B6 is a white cell, since shaded cells may not touch by a side.\nThen B5 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C5 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be a white cell.",
      set: [[24,2]] },
    // 9
    { hint: "Suppose E8 is a shaded cell.\nThen E7, D8 and F8 are white cells, since shaded cells may not touch by a side.\nThen C8 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C7 is a white cell, since shaded cells may not touch by a side.\nThen D7 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D6 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E8 must be a white cell.",
      set: [[60,2]] },
    // 10
    { hint: "Suppose E7 is a shaded cell.\nThen E6, D7 and F7 are white cells, since shaded cells may not touch by a side.\nThen C7, D6 and E5 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F5 and G5 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen C6 and C8 are white cells, since shaded cells may not touch by a side.\nThen D8 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a white cell.",
      set: [[52,2]] },
    // 11
    { hint: "Suppose C6 is a shaded cell.\nThen C5, B6, D6 and C7 are white cells, since shaded cells may not touch by a side.\nThen D7 and B5 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B4, A5 and D8 are white cells, since shaded cells may not touch by a side.\nThen C8, F8 and A6 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F7 and G8 are white cells, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C6 must be a white cell.",
      set: [[42,2]] },
    // 12
    { hint: "Suppose D6 is a shaded cell.\nThen E6 and D7 are white cells, since shaded cells may not touch by a side.\nThen C7, F7 and E5 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F5, G5, F6, G6 and G7 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen C8 and F8 are white cells, since shaded cells may not touch by a side.\nThen H6, D8, F4, G4 and G8 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F3 and G3 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken at F4 and G4: Shaded cells may not touch by a side.\nThat is not possible, so D6 must be a white cell.",
      set: [[43,2]] },
    // 13
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[51,1]] },
    // 14
    { hint: "Shaded cells may not touch by a side.",
      set: [[50,2]] },
    // 15
    { hint: "Shaded cells may not touch by a side.",
      set: [[59,2]] },
    // 16
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[58,1]] },
    // 17
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[61,1]] },
    // 18
    { hint: "Shaded cells may not touch by a side.",
      set: [[53,2]] },
    // 19
    { hint: "Shaded cells may not touch by a side.",
      set: [[62,2]] },
    // 20
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[34,1]] },
    // 21
    { hint: "Shaded cells may not touch by a side.",
      set: [[33,2]] },
    // 22
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[41,1]] },
    // 23
    { hint: "Shaded cells may not touch by a side.",
      set: [[40,2]] },
    // 24
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[32,1]] },
    // 25
    { hint: "Suppose B4 is a shaded cell.\nThen B3 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[25,2]] },
    // 26
    { hint: "Suppose H8 is a shaded cell.\nThen H7 is a white cell, since shaded cells may not touch by a side.\nThen G7 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F6 and G6 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen E6 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E5 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H8 must be a white cell.",
      set: [[63,2]] },
    // 27
    { hint: "Suppose F6 is a shaded cell.\nThen G6 and G7 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen F5 and E6 are white cells, since shaded cells may not touch by a side.\nThen H7, E5 and G5 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at E5, F5 and G5: This room already has its 1 shaded cell. The rest stay white.\nThat is not possible, so F6 must be a white cell.",
      set: [[45,2]] },
    // 28
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[44,1]] },
    // 29
    { hint: "Shaded cells may not touch by a side.",
      set: [[36,2]] },
    // 30
    { hint: "Suppose H6 is a shaded cell.\nThen H5, G6 and H7 are white cells, since shaded cells may not touch by a side.\nThen G7 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H6 must be a white cell.",
      set: [[47,2]] },
    // 31
    { hint: "Suppose G6 is a shaded cell.\nThen G7 is a white cell, since this room already has its 1 shaded cell. The rest stay white.\nThen G5 is a white cell, since shaded cells may not touch by a side.\nThen H7 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F5 is a shaded cell, since this room needs 1 shaded cell, and only these cells are left.\nThen F4 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G6 must be a white cell.",
      set: [[46,2]] },
    // 32
    { hint: "This room needs 1 shaded cell, and only these cells are left.",
      set: [[54,1]] },
    // 33
    { hint: "Shaded cells may not touch by a side.",
      set: [[55,2]] },
    // 34
    { hint: "Suppose H5 is a shaded cell.\nThen H4 and G5 are white cells, since shaded cells may not touch by a side.\nThen G4 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F5 is a shaded cell, since this room needs 1 shaded cell, and only these cells are left.\nThen G3 and F4 are white cells, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H5 must be a white cell.",
      set: [[39,2]] },
    // 35
    { hint: "Suppose F4 is a white cell.\nThen F5 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen G5 is a white cell, since this room already has its 1 shaded cell. The rest stay white.\nThen G4 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen G3 and H4 are white cells, since shaded cells may not touch by a side.\nThen H3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen H2 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a shaded cell.",
      set: [[29,1]] },
    // 36
    { hint: "Shaded cells may not touch by a side.",
      set: [[21,2]] },
    // 37
    { hint: "Shaded cells may not touch by a side.",
      set: [[30,2]] },
    // 38
    { hint: "Shaded cells may not touch by a side.",
      set: [[37,2]] },
    // 39
    { hint: "This room needs 1 shaded cell, and only these cells are left.",
      set: [[38,1]] },
    // 40
    { hint: "Suppose G3 is a shaded cell.\nThen G2 and H3 are white cells, since shaded cells may not touch by a side.\nThen H4 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a white cell.",
      set: [[22,2]] },
    // 41
    { hint: "Suppose H3 is a white cell.\nThen E3 and H4 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E2 is a white cell, since shaded cells may not touch by a side.\nThen C2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B2 and C3 are white cells, since shaded cells may not touch by a side.\nThen B3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen A3 is a white cell, since shaded cells may not touch by a side.\nThen A2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H3 must be a shaded cell.",
      set: [[23,1]] },
    // 42
    { hint: "Shaded cells may not touch by a side.",
      set: [[15,2]] },
    // 43
    { hint: "Shaded cells may not touch by a side.",
      set: [[31,2]] },
    // 44
    { hint: "Suppose A2 is a white cell.\nThen A3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B3 is a white cell, since shaded cells may not touch by a side.\nThen B2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C2 is a white cell, since shaded cells may not touch by a side.\nThen E2 and C3 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E1, F2 and E3 are white cells, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[8,1]] },
    // 45
    { hint: "Shaded cells may not touch by a side.",
      set: [[9,2]] },
    // 46
    { hint: "Shaded cells may not touch by a side.",
      set: [[16,2]] },
    // 47
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[17,1]] },
    // 48
    { hint: "Shaded cells may not touch by a side.",
      set: [[18,2]] },
    // 49
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[20,1]] },
    // 50
    { hint: "Shaded cells may not touch by a side.",
      set: [[12,2]] },
    // 51
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[10,1]] },
    // 52
    { hint: "Suppose F1 is a shaded cell.\nThen E1, G1 and F2 are white cells, since shaded cells may not touch by a side.\nThen G2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 53
    { hint: "Suppose G1 is a shaded cell.\nThen H1 and G2 are white cells, since shaded cells may not touch by a side.\nThen F2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E1 is a white cell, since this room already has its 4 shaded cells. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 54
    { hint: "Suppose E1 is a white cell.\nThen F2 and G2 are shaded cells, since this room needs 4 shaded cells, and only these cells are left.\nNow a rule is broken at F2 and G2: Shaded cells may not touch by a side.\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 55
    { hint: "Suppose F2 is a shaded cell.\nThen G2 is a white cell, since this room already has its 4 shaded cells. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F2 must be a white cell.",
      set: [[13,2]] },
    // 56
    { hint: "This room needs 4 shaded cells, and only these cells are left.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
