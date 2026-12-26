// Tetroid, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tetroid', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGV0cm9pZCIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4IjoiMDEwMTAwMDAwMDEwMDAwMDAwMTAwMDEwMCJ9fQ',
  steps: [
    // 1
    { hint: "D5 has only this room left: E3 E4 D5 E5.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[19,2]] },
    // 2
    { hint: "A1 has only these rooms left: A1 A2 B2 B3, or A1 A2 B2 C2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 3
    { hint: "A2 has only these rooms left: A1 A2 B2 B3, or A1 A2 B2 C2.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[4,2]] },
    // 4
    { hint: "Every room that can hold A4 also holds B4: they share a room.",
      set: [[12,2]] },
    // 5
    { hint: "Every room that can hold C1 also holds C2: they share a room.",
      set: [[22,2]] },
    // 6
    { hint: "B2 has only this room left: A1 A2 B2 B3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 7
    { hint: "B2 has only this room left: A1 A2 B2 B3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[26,2]] },
    // 8
    { hint: "B3 has only this room left: A1 A2 B2 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 9
    { hint: "B3 has only this room left: A1 A2 B2 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 10
    { hint: "Every room that can hold E1 also holds E2: they share a room.",
      set: [[24,2]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C1 C2 C3 C4.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 12
    { hint: "C2 has only these rooms left: C1 C2 C3 C4, or C1 C2 C3 D3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[27,2]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C1 C2 C3 C4.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 14
    { hint: "C3 has only this room left: C1 C2 C3 C4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[32,2]] },
    // 15
    { hint: "B4 has only this room left: A4 B4 A5 B5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 16
    { hint: "A5 has only this room left: A4 B4 A5 B5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 17
    { hint: "A4 has only this room left: A4 B4 A5 B5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[35,2]] },
    // 18
    { hint: "B4 has only this room left: A4 B4 A5 B5.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[36,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: E1 D2 E2 D3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 20
    { hint: "D2 has only these rooms left: E1 D2 E2 E3, or E1 D2 E2 D3.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[7,2]] },
    // 21
    { hint: "E4 has only this room left: E3 E4 D5 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[39,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E1 D2 E2 D3.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
