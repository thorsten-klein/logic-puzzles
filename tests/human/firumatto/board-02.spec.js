// Firumatto, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('firumatto', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZmlydW1hdHRvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwwLDMsMCwwLDAsMCwwLDAsMCwwLDAsNCwwLDAsMCwwLDAsMCw0LDIsMCwwLDIsMSJ9fQ',
  steps: [
    // 1
    { hint: "E5 has only this room left: E5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 2
    { hint: "C1 has only these rooms left: A1 B1 C1, or B1 C1 D1, or C1 D1 E1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 3
    { hint: "E5 has only this room left: E5.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 4
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E1 E2 E3 E4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 5
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only these rooms left: B2 C2, or C2, or C2 C3 C4 C5.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D4 D5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 7
    { hint: "E4 has only this room left: E1 E2 E3 E4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: E1 E2 E3 E4.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C2 C3 C4 C5.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D1 D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only these rooms left: B2 B3, or B3 B4, or B3 B4 B5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 12
    { hint: "C3 has only this room left: C2 C3 C4 C5.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 13
    { hint: "C3 has only this room left: C2 C3 C4 C5.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 14
    { hint: "C3 has only this room left: C2 C3 C4 C5.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[32,2]] },
    // 15
    { hint: "C4 has only this room left: C2 C3 C4 C5.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 16
    { hint: "C4 has only this room left: C2 C3 C4 C5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[37,2]] },
    // 17
    { hint: "C5 has only this room left: C2 C3 C4 C5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 18
    { hint: "C5 has only this room left: C2 C3 C4 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: A1 B1 C1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A4 A5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A4 A5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[16,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 B1 C1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 C1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A2 B2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: A2 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: D1 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
