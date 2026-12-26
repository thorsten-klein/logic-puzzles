// Clouds, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('clouds', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiY2xvdWRzIiwiZCI6eyJuIjoxMCwiciI6IjUsNSwyLDUsMyw3LDQsNCw0LDAiLCJjIjoiMCw2LDYsMiwyLDAsNyw3LDcsMiJ9fQ',
  steps: [
    // 1
    { hint: "Row 10 has no cloud cells. All its cells are sky.",
      set: [[90,2],[91,2],[92,2],[93,2],[94,2],[95,2],[96,2],[97,2],[98,2],[99,2]] },
    // 2
    { hint: "Column 1 has no cloud cells. All its cells are sky.",
      set: [[0,2],[10,2],[20,2],[30,2],[40,2],[50,2],[60,2],[70,2],[80,2]] },
    // 3
    { hint: "Column 6 has no cloud cells. All its cells are sky.",
      set: [[5,2],[15,2],[25,2],[35,2],[45,2],[55,2],[65,2],[75,2],[85,2]] },
    // 4
    { hint: "Suppose C6 is a sky cell.\nThen B6, D6, E6, G6, H6, I6 and J6 are cloud cells, since row 6 needs 7 cloud cells. The open cells must all be cloud.\nNow a cloud can not be two cells wide and high. So C6 is a cloud cell.",
      set: [[52,1]] },
    // 5
    { hint: "Suppose D6 is a sky cell.\nThen B6, E6, G6, H6, I6 and J6 are cloud cells, since row 6 needs 7 cloud cells. The open cells must all be cloud.\nNow a cloud can not be two cells wide and high. So D6 is a cloud cell.",
      set: [[53,1]] },
    // 6
    { hint: "Suppose D1 is a cloud cell.\nThen D2 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nNow a rule is broken at D1, D2 and D6: Column 4 already has its 2 cloud cells. The rest is sky. So D1 is a sky cell.",
      set: [[3,2]] },
    // 7
    { hint: "Suppose E1 is a cloud cell.\nNow a cloud can not be two cells wide and high. So E1 is a sky cell.",
      set: [[4,2]] },
    // 8
    { hint: "Suppose B1 is a sky cell.\nThen C1, G1, H1, I1 and J1 are cloud cells, since row 1 needs 5 cloud cells. The open cells must all be cloud.\nNow a cloud can not be two cells wide and high. So B1 is a cloud cell.",
      set: [[1,1]] },
    // 9
    { hint: "A cloud is at least two cells wide and high. This cloud can only grow here.",
      set: [[2,1]] },
    // 10
    { hint: "A cloud is at least two cells wide and high. This cloud can only grow here.",
      set: [[11,1]] },
    // 11
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[12,1]] },
    // 12
    { hint: "Clouds are rectangles. This cell would make an L shape, so it is sky.",
      set: [[13,2]] },
    // 13
    { hint: "Suppose E2 is a cloud cell.\nNow a cloud can not be two cells wide and high. So E2 is a sky cell.",
      set: [[14,2]] },
    // 14
    { hint: "Suppose D3 is a cloud cell.\nNow the cloud cells in the 2×2 block at C2 can not be part of a rectangle. So D3 is a sky cell.",
      set: [[23,2]] },
    // 15
    { hint: "Suppose E3 is a cloud cell.\nNow a cloud can not be two cells wide and high. So E3 is a sky cell.",
      set: [[24,2]] },
    // 16
    { hint: "Suppose H1 is a sky cell.\nThen G1, I1 and J1 are cloud cells, since row 1 needs 5 cloud cells. The open cells must all be cloud.\nNow a cloud can not be two cells wide and high. So H1 is a cloud cell.",
      set: [[7,1]] },
    // 17
    { hint: "A cloud is at least two cells wide and high. This cloud can only grow here.",
      set: [[17,1]] },
    // 18
    { hint: "Suppose D4 is a cloud cell.\nThen D5 is a cloud cell, since a cloud is at least two cells wide and high. This cloud can only grow here.\nNow a rule is broken at D4, D5 and D6: Column 4 already has its 2 cloud cells. The rest is sky. So D4 is a sky cell.",
      set: [[33,2]] },
    // 19
    { hint: "Suppose E4 is a cloud cell.\nNow a cloud can not be two cells wide and high. So E4 is a sky cell.",
      set: [[34,2]] },
    // 20
    { hint: "Suppose B4 is a sky cell.\nThen C4, G4, H4, I4 and J4 are cloud cells, since row 4 needs 5 cloud cells. The open cells must all be cloud.\nNow a cloud can not be two cells wide and high. So B4 is a cloud cell.",
      set: [[31,1]] },
    // 21
    { hint: "A cloud is at least two cells wide and high. This cloud can only grow here.",
      set: [[32,1]] },
    // 22
    { hint: "Suppose D5 is a cloud cell.\nNow the cloud cells in the 2×2 block at C4 can not be part of a rectangle. So D5 is a sky cell.",
      set: [[43,2]] },
    // 23
    { hint: "Clouds are rectangles. This cell would make an L shape, so it is sky.",
      set: [[42,2]] },
    // 24
    { hint: "Clouds are rectangles. This cell would make an L shape, so it is sky.",
      set: [[41,2]] },
    // 25
    { hint: "A cloud is at least two cells wide and high. This cloud can only grow here.",
      set: [[21,1]] },
    // 26
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[22,1]] },
    // 27
    { hint: "Row 3 already has its 2 cloud cells. The rest is sky.",
      set: [[26,2],[27,2],[28,2],[29,2]] },
    // 28
    { hint: "A cloud is at least two cells wide and high. This cloud can only grow here.",
      set: [[62,1]] },
    // 29
    { hint: "Column 3 already has its 6 cloud cells. The rest is sky.",
      set: [[72,2],[82,2]] },
    // 30
    { hint: "Clouds are rectangles. Three cloud cells in a 2×2 block need the fourth too.",
      set: [[63,1]] },
    // 31
    { hint: "Column 4 already has its 2 cloud cells. The rest is sky.",
      set: [[73,2],[83,2]] },
    // 32
    { hint: "Suppose E5 is a cloud cell.\nNow the cloud cells in the 2×2 block at D5 can not be part of a rectangle. So E5 is a sky cell.",
      set: [[44,2]] },
    // 33
    { hint: "Suppose B8 is a cloud cell.\nNow the cloud cells in the 2×2 block at B7 can not be part of a rectangle. So B8 is a sky cell.",
      set: [[71,2]] },
    // 34
    { hint: "Suppose E8 is a cloud cell.\nNow the cloud cells in the 2×2 block at D7 can not be part of a rectangle. So E8 is a sky cell.",
      set: [[74,2]] },
    // 35
    { hint: "Row 8 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[76,1],[77,1],[78,1],[79,1]] },
    // 36
    { hint: "Suppose B9 is a cloud cell.\nNow a cloud can not be two cells wide and high. So B9 is a sky cell.",
      set: [[81,2]] },
    // 37
    { hint: "Column 2 needs 6 cloud cells. The open cells must all be cloud.",
      set: [[51,1],[61,1]] },
    // 38
    { hint: "Suppose E9 is a cloud cell.\nNow a cloud can not be two cells wide and high. So E9 is a sky cell.",
      set: [[84,2]] },
    // 39
    { hint: "Row 9 needs 4 cloud cells. The open cells must all be cloud.",
      set: [[86,1],[87,1],[88,1],[89,1]] },
    // 40
    { hint: "Column 5 needs 2 cloud cells. The open cells must all be cloud.",
      set: [[54,1],[64,1]] },
    // 41
    { hint: "Row 7 already has its 4 cloud cells. The rest is sky.",
      set: [[66,2],[67,2],[68,2],[69,2]] },
    // 42
    { hint: "Column 7 needs 7 cloud cells. The open cells must all be cloud.",
      set: [[6,1],[16,1],[36,1],[46,1],[56,1]] },
    // 43
    { hint: "Column 8 needs 7 cloud cells. The open cells must all be cloud.",
      set: [[37,1],[47,1],[57,1]] },
    // 44
    { hint: "Column 9 needs 7 cloud cells. The open cells must all be cloud.",
      set: [[8,1],[18,1],[38,1],[48,1],[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
