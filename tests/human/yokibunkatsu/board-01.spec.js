// Yokibunkatsu, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yokibunkatsu', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieW9raWJ1bmthdHN1IiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwwLDAsMCwwLDEsMCwwLDAsMCwxLDAsMCwxLDAsMCwwLDAsMSwwLDAsMCwwLDAsMCIsIngiOiIwMDAwMDAwMTAwMDAwMDAxMDAwMDEwMDExIn19',
  steps: [
    // 1
    { hint: "D1 has only this room left: A1 B1 C1 D1 A2.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "B5 has only these rooms left: A2 B2 B3 B4 B5, or B2 A3 B3 B4 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 3
    { hint: "D1 has only this room left: A1 B1 C1 D1 A2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 4
    { hint: "A3 has only these rooms left: B1 B2 A3 B3 B4, or B2 A3 B3 B4 B5.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 5
    { hint: "D4 has only these rooms left: E1 E2 E3 D4 E4, or C3 C4 D4 E4 C5, or E3 C4 D4 E4 C5.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 6
    { hint: "C1 has only this room left: A1 B1 C1 D1 A2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 7
    { hint: "A3 has only these rooms left: B1 B2 A3 B3 B4, or B2 A3 B3 B4 B5.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[8,2]] },
    // 8
    { hint: "A2 has only this room left: A1 B1 C1 D1 A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 9
    { hint: "B3 has only these rooms left: B1 B2 A3 B3 B4, or B2 A3 B3 B4 B5.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 10
    { hint: "B4 has only these rooms left: B1 B2 A3 B3 B4, or B2 A3 B3 B4 B5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 11
    { hint: "A1 has only this room left: A1 B1 C1 D1 A2.\nEvery room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 12
    { hint: "B1 has only this room left: A1 B1 C1 D1 A2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 13
    { hint: "B1 has only this room left: A1 B1 C1 D1 A2.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 14
    { hint: "D4 has only these rooms left: E1 E2 E3 D4 E4, or C3 C4 D4 E4 C5, or E3 C4 D4 E4 C5.\nEvery room that can hold D4 also holds E4: they share a room.",
      set: [[15,2]] },
    // 15
    { hint: "A1 has only this room left: A1 B1 C1 D1 A2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 16
    { hint: "E1 has only this room left: E1 E2 E3 D4 E4.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[24,2]] },
    // 17
    { hint: "E2 has only this room left: E1 E2 E3 D4 E4.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 18
    { hint: "B2 has only this room left: B2 A3 B3 B4 B5.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[26,2]] },
    // 19
    { hint: "D2 has only these rooms left: D2 C3 D3 E3 C4, or D2 C3 D3 C4 C5.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[28,2]] },
    // 20
    { hint: "E2 has only this room left: E1 E2 E3 D4 E4.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[29,2]] },
    // 21
    { hint: "D3 has only this room left: D2 C3 D3 C4 C5.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 22
    { hint: "B3 has only this room left: B2 A3 B3 B4 B5.\nEvery room that can hold B3 also holds B4: they share a room.",
      set: [[31,2]] },
    // 23
    { hint: "C3 has only these rooms left: D2 C3 D3 C4 C5, or C3 C4 D4 E4 C5.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[32,2]] },
    // 24
    { hint: "E3 has only this room left: E1 E2 E3 D4 E4.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[34,2]] },
    // 25
    { hint: "C4 has only this room left: D2 C3 D3 C4 C5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
