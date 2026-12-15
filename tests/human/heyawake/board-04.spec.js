// Heyawake, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyawake', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiaGV5YXdha2UiLCJkIjp7InIiOjksImMiOjksImciOiIwMDAwMDAwMDAxMDIwMjAzMDMwNDA0MDUwNTAxMDIwMjAzMDMwNjA2MDUwNTAxMDIwMjAzMDMwNjA2MDUwNTAxMDIwMjA3MDgwNjA2MDUwNTA5MDkwOTA3MDgwYTBiMGMwYzBjMGMwZDA3MGUwYTBiMGMwYzBjMGMwZDA3MGUwYTBmMGMwYzBjMGMwZDBnMGgwaTBmMGowajBqMGowazBnMGgiLCJuIjoiLTEsLTEsLTEsMiwtMSwxLDIsLTEsLTEsMiwwLC0xLDIsLTEsLTEsLTEsLTEsLTEsLTEsMSwtMSJ9fQ',
  steps: [
    // 1
    { hint: "This room has a 0. All its cells stay white.",
      set: [[45,2],[54,2],[63,2]] },
    // 2
    { hint: "Suppose E5 is a white cell.\nThen F5 and G5 are shaded cells, since this room needs 2 shaded cells, and only these cells are left.\nThen F4 and G4 are white cells, since shaded cells may not touch by a side.\nNow a rule is broken at F5 and G5: Shaded cells may not touch by a side.\nThat is not possible, so E5 must be a shaded cell.",
      set: [[40,1]] },
    // 3
    { hint: "Shaded cells may not touch by a side.",
      set: [[31,2]] },
    // 4
    { hint: "Shaded cells may not touch by a side.",
      set: [[39,2]] },
    // 5
    { hint: "Shaded cells may not touch by a side.",
      set: [[41,2]] },
    // 6
    { hint: "This room needs 2 shaded cells, and only these cells are left.",
      set: [[42,1]] },
    // 7
    { hint: "Shaded cells may not touch by a side.",
      set: [[33,2]] },
    // 8
    { hint: "Shaded cells may not touch by a side.",
      set: [[49,2]] },
    // 9
    { hint: "Shaded cells may not touch by a side.",
      set: [[43,2]] },
    // 10
    { hint: "Shaded cells may not touch by a side.",
      set: [[51,2]] },
    // 11
    { hint: "Suppose I5 is a shaded cell.\nThen I4 and I6 are white cells, since shaded cells may not touch by a side.\nThen H4 and H6 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen H3 and H7 are white cells, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I5 must be a white cell.",
      set: [[44,2]] },
    // 12
    { hint: "Suppose D7 is a shaded cell.\nThen D6, C7, E7 and D8 are white cells, since shaded cells may not touch by a side.\nThen B7 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B6 and B8 are white cells, since shaded cells may not touch by a side.\nThen C6 and C8 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at C6, D6, E6, F6, C7, D7, E7, F7, C8, D8, E8 and F8: This room already has its 2 shaded cells. The rest stay white.\nThat is not possible, so D7 must be a white cell.",
      set: [[57,2]] },
    // 13
    { hint: "Suppose B6 is a white cell.\nThen C6 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen C5, D6 and C7 are white cells, since shaded cells may not touch by a side.\nThen B7 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B8 is a white cell, since shaded cells may not touch by a side.\nThen C8 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F6, E7, F7, D8, E8 and F8 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nThen C9 is a white cell, since shaded cells may not touch by a side.\nThen H6, D9, F4 and F9 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at C9, D9, E9 and F9: This room already has its 1 shaded cell. The rest stay white.\nThat is not possible, so B6 must be a shaded cell.",
      set: [[46,1]] },
    // 14
    { hint: "Shaded cells may not touch by a side.",
      set: [[37,2]] },
    // 15
    { hint: "Shaded cells may not touch by a side.",
      set: [[47,2]] },
    // 16
    { hint: "Shaded cells may not touch by a side.",
      set: [[55,2]] },
    // 17
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[56,1]] },
    // 18
    { hint: "Shaded cells may not touch by a side.",
      set: [[65,2]] },
    // 19
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[64,1]] },
    // 20
    { hint: "Shaded cells may not touch by a side.",
      set: [[73,2]] },
    // 21
    { hint: "Suppose A9 is a white cell.\nThen C9 and A5 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D9, E9 and F9 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen A4 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A9 must be a shaded cell.",
      set: [[72,1]] },
    // 22
    { hint: "Suppose A5 is a shaded cell.\nThen A4 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be a white cell.",
      set: [[36,2]] },
    // 23
    { hint: "Suppose C9 is a shaded cell.\nThen D9, E9 and F9 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C9 must be a white cell.",
      set: [[74,2]] },
    // 24
    { hint: "Suppose E7 is a shaded cell.\nThen D6, F6, F7, D8, E8 and F8 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nThen H6, D9, F4 and F9 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at C9, D9, E9 and F9: This room already has its 1 shaded cell. The rest stay white.\nThat is not possible, so E7 must be a white cell.",
      set: [[58,2]] },
    // 25
    { hint: "Suppose E8 is a shaded cell.\nThen D6, F6, F7, D8 and F8 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nThen E9 is a white cell, since shaded cells may not touch by a side.\nThen H6, D9, F4 and F9 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at C9, D9, E9 and F9: This room already has its 1 shaded cell. The rest stay white.\nThat is not possible, so E8 must be a white cell.",
      set: [[67,2]] },
    // 26
    { hint: "Suppose H7 is a shaded cell.\nThen H6, G7, I7 and H8 are white cells, since shaded cells may not touch by a side.\nThen F6 and I6 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D6, F7, D8 and F8 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nThen G8 and D9 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E9 and F9 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen G9 is a white cell, since shaded cells may not touch by a side.\nThen H9 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen I9 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H7 must be a white cell.",
      set: [[61,2]] },
    // 27
    { hint: "Suppose D3 is a shaded cell.\nThen C2, D2, C3, C4, D4 and C5 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen E3 is a white cell, since shaded cells may not touch by a side.\nThen B4, F4 and C1 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B1, D1, B3, F3 and A4 are white cells, since shaded cells may not touch by a side.\nThen B2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen A3 is a shaded cell, since this room needs 2 shaded cells, and only these cells are left.\nThen A2 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[21,2]] },
    // 28
    { hint: "Suppose D2 is a shaded cell.\nThen C2, C3, C4, D4 and C5 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen D1 and E2 are white cells, since shaded cells may not touch by a side.\nThen B4, F4 and C1 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B1, B3, F3 and A4 are white cells, since shaded cells may not touch by a side.\nThen E3 and B2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen A3 is a shaded cell, since this room needs 2 shaded cells, and only these cells are left.\nThen A2 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be a white cell.",
      set: [[12,2]] },
    // 29
    { hint: "Suppose C3 is a shaded cell.\nThen C2, C4, D4 and C5 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen B3 is a white cell, since shaded cells may not touch by a side.\nThen B4 and F4 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F3 and A4 are white cells, since shaded cells may not touch by a side.\nThen E3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen A3 is a shaded cell, since this room needs 2 shaded cells, and only these cells are left.\nThen A2 and E2 are white cells, since shaded cells may not touch by a side.\nThen B2 and F2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B1, F1 and G2 are white cells, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[20,2]] },
    // 30
    { hint: "Suppose C4 is a shaded cell.\nThen C2, D4 and C5 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen B4 is a white cell, since shaded cells may not touch by a side.\nThen F4 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F3 is a white cell, since shaded cells may not touch by a side.\nThen E3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E2 is a white cell, since shaded cells may not touch by a side.\nThen B2 and F2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B1, F1, A2, B3 and G2 are white cells, since shaded cells may not touch by a side.\nThen A3 and A4 are shaded cells, since this room needs 2 shaded cells, and only these cells are left.\nNow a rule is broken at A3 and A4: Shaded cells may not touch by a side.\nThat is not possible, so C4 must be a white cell.",
      set: [[29,2]] },
    // 31
    { hint: "Suppose C5 is a shaded cell.\nThen C2 and D4 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen B4 and F4 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B3, F3 and A4 are white cells, since shaded cells may not touch by a side.\nThen E3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen A3 is a shaded cell, since this room needs 2 shaded cells, and only these cells are left.\nThen A2 and E2 are white cells, since shaded cells may not touch by a side.\nThen B2 and F2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B1, F1 and G2 are white cells, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[38,2]] },
    // 32
    { hint: "Suppose D1 is a shaded cell.\nThen C1 and E1 are white cells, since shaded cells may not touch by a side.\nThen C2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D4 is a white cell, since this room already has its 1 shaded cell. The rest stay white.\nThen B2 is a white cell, since shaded cells may not touch by a side.\nThen B4 and F4 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen B3, F3 and A4 are white cells, since shaded cells may not touch by a side.\nThen E3 and B1 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen A3 is a shaded cell, since this room needs 2 shaded cells, and only these cells are left.\nThen A1, A2 and E2 are white cells, since shaded cells may not touch by a side.\nThen F2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F1 and G2 are white cells, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 33
    { hint: "Suppose G1 is a shaded cell.\nThen F1, H1 and G2 are white cells, since shaded cells may not touch by a side.\nThen E1 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E2 is a white cell, since shaded cells may not touch by a side.\nThen F2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F3 is a white cell, since shaded cells may not touch by a side.\nThen E3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 34
    { hint: "Suppose D6 is a shaded cell.\nThen F6, F7, D8 and F8 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nThen H6, G7, F4 and F9 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen D9 and E9 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen F3, I6, G8 and G9 are white cells, since shaded cells may not touch by a side.\nThen E3 and H8 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E2, I8 and H9 are white cells, since shaded cells may not touch by a side.\nThen F2, I9 and I7 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F1 and G2 are white cells, since shaded cells may not touch by a side.\nThen E1 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a white cell.",
      set: [[48,2]] },
    // 35
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[30,1]] },
    // 36
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[11,2]] },
    // 37
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[2,1]] },
    // 38
    { hint: "Shaded cells may not touch by a side.",
      set: [[1,2]] },
    // 39
    { hint: "Suppose E9 is a shaded cell.\nThen D9 and F9 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nThen D8 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F6, F7 and F8 are white cells, since this room already has its 2 shaded cells. The rest stay white.\nThen H6, G7 and F4 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow a rule is broken at F5, F6, F7, F8 and F9: A straight white line may not cross two room borders. This cell must be shaded to break it.\nThat is not possible, so E9 must be a white cell.",
      set: [[76,2]] },
    // 40
    { hint: "Suppose F4 is a shaded cell.\nThen F3 is a white cell, since shaded cells may not touch by a side.\nThen E3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen E2 is a white cell, since shaded cells may not touch by a side.\nThen B2 and F2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen F1, A2, B3 and G2 are white cells, since shaded cells may not touch by a side.\nThen E1 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F4 must be a white cell.",
      set: [[32,2]] },
    // 41
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[34,1]] },
    // 42
    { hint: "Shaded cells may not touch by a side.",
      set: [[25,2]] },
    // 43
    { hint: "Shaded cells may not touch by a side.",
      set: [[35,2]] },
    // 44
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[50,1]] },
    // 45
    { hint: "This room already has its 2 shaded cells. The rest stay white.",
      set: [[59,2],[66,2],[68,2]] },
    // 46
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[60,1]] },
    // 47
    { hint: "Shaded cells may not touch by a side.",
      set: [[69,2]] },
    // 48
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[70,1]] },
    // 49
    { hint: "Shaded cells may not touch by a side.",
      set: [[71,2]] },
    // 50
    { hint: "Shaded cells may not touch by a side.",
      set: [[79,2]] },
    // 51
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[75,1]] },
    // 52
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[77,2]] },
    // 53
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[78,1]] },
    // 54
    { hint: "Suppose I9 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I9 must be a white cell.",
      set: [[80,2]] },
    // 55
    { hint: "Suppose I3 is a shaded cell.\nThen I2 is a white cell, since shaded cells may not touch by a side.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I3 must be a white cell.",
      set: [[26,2]] },
    // 56
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[53,1]] },
    // 57
    { hint: "Shaded cells may not touch by a side.",
      set: [[52,2]] },
    // 58
    { hint: "Shaded cells may not touch by a side.",
      set: [[62,2]] },
    // 59
    { hint: "Suppose H1 is a shaded cell.\nThen I1 and H2 are white cells, since shaded cells may not touch by a side.\nThen I2 is a shaded cell, since this room needs 2 shaded cells, and only these cells are left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so H1 must be a white cell.",
      set: [[7,2]] },
    // 60
    { hint: "Suppose H2 is a white cell.\nThen I1 and I2 are shaded cells, since this room needs 2 shaded cells, and only these cells are left.\nNow a rule is broken at I1 and I2: Shaded cells may not touch by a side.\nThat is not possible, so H2 must be a shaded cell.",
      set: [[16,1]] },
    // 61
    { hint: "Shaded cells may not touch by a side.",
      set: [[15,2]] },
    // 62
    { hint: "Shaded cells may not touch by a side.",
      set: [[17,2]] },
    // 63
    { hint: "This room needs 2 shaded cells, and only these cells are left.",
      set: [[8,1]] },
    // 64
    { hint: "Suppose E1 is a shaded cell.\nThen F1 and E2 are white cells, since shaded cells may not touch by a side.\nThen B2 and F2 are shaded cells, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nThen A2, B3 and F3 are white cells, since shaded cells may not touch by a side.\nThen E3 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 65
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[5,1]] },
    // 66
    { hint: "Shaded cells may not touch by a side.",
      set: [[14,2]] },
    // 67
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[13,1]] },
    // 68
    { hint: "Shaded cells may not touch by a side.",
      set: [[22,2]] },
    // 69
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[19,1]] },
    // 70
    { hint: "Shaded cells may not touch by a side.",
      set: [[10,2]] },
    // 71
    { hint: "Shaded cells may not touch by a side.",
      set: [[18,2]] },
    // 72
    { hint: "Shaded cells may not touch by a side.",
      set: [[28,2]] },
    // 73
    { hint: "This room needs 2 shaded cells, and only these cells are left.",
      set: [[27,1]] },
    // 74
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[23,1]] },
    // 75
    { hint: "Shaded cells may not touch by a side.",
      set: [[24,2]] },
    // 76
    { hint: "Suppose A1 is a white cell.\nThen A2 is a shaded cell, since a straight white line may not cross two room borders. This cell must be shaded to break it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
