// Jemini, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('jemini', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiamVtaW5pIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMCwwLDAsMCwwLDAsNCwwLDAsMCwwLDMsNCwwLDAsMCwwLDQsMCwyLDAsMCwwLDAsMSwwLDAsMCwyLDAsMywwLDMsMiwwLDAiLCJ4IjoiMSwxMiwyMCwyMiwyNSwyNiwzMSw0NCw0NSw1Miw1MyJ9fQ',
  steps: [
    // 1
    { hint: "A6 has only this room left: A6.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 2
    { hint: "No room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 3
    { hint: "No room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 4
    { hint: "No room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 5
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 8
    { hint: "Every room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: D2 E2 D3 E3 F3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 10
    { hint: "Every room that can hold D3 also holds E3: they share a room.",
      set: [[13,2]] },
    // 11
    { hint: "Every room that can hold E3 also holds F3: they share a room.",
      set: [[14,2]] },
    // 12
    { hint: "Every room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 13
    { hint: "Every room that can hold E2 also holds E3: they share a room.",
      set: [[40,2]] },
    // 14
    { hint: "D1 has only these rooms left: C1 D1 E1 F1 F2, or D1 E1 F1 D2 F2, or D1 E1 F1 F2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 15
    { hint: "E1 has only these rooms left: C1 D1 E1 F1 F2, or D1 E1 F1 D2 F2, or D1 E1 F1 F2.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 16
    { hint: "E1 has only these rooms left: C1 D1 E1 F1 F2, or D1 E1 F1 D2 F2, or D1 E1 F1 F2.\nEvery room that can hold E1 also holds F1: they share a room.",
      set: [[4,2]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A4 A5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: B4 C4 B5 C5 B6.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 19
    { hint: "Every room that can hold D4 also holds D5: they share a room.",
      set: [[51,2]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: D4 E4 F4 D5 D6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 21
    { hint: "Every room that can hold D5 also holds D6: they share a room.",
      set: [[57,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: D4 E4 F4 D5 D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: C1 D1 E1 F1 F2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 24
    { hint: "C1 has only this room left: C1 D1 E1 F1 F2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 25
    { hint: "D1 has only this room left: C1 D1 E1 F1 F2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 26
    { hint: "D2 has only this room left: D2 E2 D3 E3 F3.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[8,2]] },
    // 27
    { hint: "E3 has only this room left: D2 E2 D3 E3 F3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 28
    { hint: "F3 has only this room left: D2 E2 D3 E3 F3.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 29
    { hint: "D2 has only this room left: D2 E2 D3 E3 F3.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 31
    { hint: "A4 has only this room left: A4 A5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B2 C2 A3 B3 C3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: B4 C4 B5 C5 B6.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
