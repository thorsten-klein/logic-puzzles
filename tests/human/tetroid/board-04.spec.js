// Tetroid, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tetroid', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGV0cm9pZCIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAiLCJ4IjoiMDAwMDAwMDAwMTEwMDAwMDExMDAwMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "A5 has only this room left: A4 A5 B5 C5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 2
    { hint: "B5 has only this room left: A4 A5 B5 C5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[17,2]] },
    // 3
    { hint: "A4 has only this room left: A4 A5 B5 C5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[35,2]] },
    // 4
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2 B2 B3.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 5
    { hint: "A1 has only these rooms left: A1 A2 B2 B3, or A1 A2 B2 C2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 6
    { hint: "A2 has only these rooms left: A1 A2 B2 B3, or A1 A2 B2 C2.\nEvery room that can hold A2 also holds B2: they share a room.",
      set: [[4,2]] },
    // 7
    { hint: "B2 has only these rooms left: A1 A2 B2 B3, or A1 A2 B2 C2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 8
    { hint: "Every room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A1 A2 B2 B3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 10
    { hint: "B2 has only this room left: A1 A2 B2 B3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[26,2]] },
    // 11
    { hint: "B3 has only this room left: A1 A2 B2 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: C2 D2 C3 D3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 13
    { hint: "E3 has only this room left: E3 D4 E4 E5.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[34,2]] },
    // 14
    { hint: "E4 has only this room left: E3 D4 E4 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[39,2]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: B1 C1 D1 E1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 16
    { hint: "C1 has only these rooms left: B1 C1 D1 D2, or B1 C1 D1 E1.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 17
    { hint: "C3 has only these rooms left: C2 D2 C3 D3, or C2 C3 D3 D4, or D2 C3 D3 D4.\nEvery room that can hold C3 also holds D3: they share a room.",
      set: [[10,2]] },
    // 18
    { hint: "C2 has only these rooms left: C2 D2 C3 D3, or C2 C3 D3 D4.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[27,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: B1 C1 D1 E1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 20
    { hint: "D1 has only this room left: B1 C1 D1 E1.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 21
    { hint: "D2 has only this room left: C2 D2 C3 D3.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[28,2]] },
    // 22
    { hint: "D3 has only this room left: C2 D2 C3 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
