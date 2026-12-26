// Sashikazune, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikazune', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYXp1bmUiLCJkIjp7InIiOjUsImMiOjUsImciOiIwLDAsMCwwLDAsMywwLDEsMCwzLDAsMCwyLDAsMCwwLDAsMywwLDAsNSwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "A5 has only these rooms left: E3 E4 A5 B5 C5 D5 E5, or E4 A5 B5 C5 D5 E5.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 2
    { hint: "A5 has only these rooms left: E3 E4 A5 B5 C5 D5 E5, or E4 A5 B5 C5 D5 E5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 3
    { hint: "B5 has only these rooms left: E3 E4 A5 B5 C5 D5 E5, or E4 A5 B5 C5 D5 E5.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 4
    { hint: "B5 has only these rooms left: E3 E4 A5 B5 C5 D5 E5, or E4 A5 B5 C5 D5 E5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[17,2]] },
    // 5
    { hint: "C5 has only these rooms left: E3 E4 A5 B5 C5 D5 E5, or E4 A5 B5 C5 D5 E5.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 6
    { hint: "C5 has only these rooms left: E3 E4 A5 B5 C5 D5 E5, or E4 A5 B5 C5 D5 E5.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[18,2]] },
    // 7
    { hint: "D5 has only these rooms left: E3 E4 A5 B5 C5 D5 E5, or E4 A5 B5 C5 D5 E5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 8
    { hint: "D5 has only these rooms left: E3 E4 A5 B5 C5 D5 E5, or E4 A5 B5 C5 D5 E5.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[19,2]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 C1 D1 E1 B2 B3.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 10
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[20,2]] },
    // 11
    { hint: "No room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 12
    { hint: "Every room that can hold A2 also holds A3: they share a room.",
      set: [[25,2]] },
    // 13
    { hint: "No room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 14
    { hint: "Every room that can hold A4 also holds B4: they share a room.",
      set: [[12,2]] },
    // 15
    { hint: "Every room that can hold A3 also holds A4: they share a room.",
      set: [[30,2]] },
    // 16
    { hint: "No room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B1 C1 D1 E1 B2 B3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 18
    { hint: "Every room that can hold C2 also holds D2: they share a room.",
      set: [[6,2]] },
    // 19
    { hint: "No room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 20
    { hint: "No room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 21
    { hint: "Every room that can hold B1 also holds B2: they share a room.",
      set: [[21,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B1 C1 D1 E1 B2 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 23
    { hint: "Every room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 24
    { hint: "C2 has only these rooms left: C2 D2 C3, or C2 D2 C3 C4, or C2 D2 E2 C3.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 25
    { hint: "C2 has only these rooms left: C2 D2 C3, or C2 D2 C3 C4, or C2 D2 E2 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[27,2]] },
    // 26
    { hint: "C3 has only these rooms left: C2 D2 C3, or C2 D2 C3 C4, or C2 D2 E2 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: A1 A2 A3 A4 B4 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D3 E3 D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 29
    { hint: "E2 has only this room left: C2 D2 E2 C3.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 30
    { hint: "E2 has only this room left: C2 D2 E2 C3.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 31
    { hint: "D3 has only these rooms left: D3 E3 D4, or D3 E3 E4.\nEvery room that can hold D3 also holds E3: they share a room.",
      set: [[11,2]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C2 D2 E2 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: D3 E3 D4.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
