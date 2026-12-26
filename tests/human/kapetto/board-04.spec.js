// Kapetto, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kapetto', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2FwZXR0byIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjIsMiwwLDAsMiwwLDAsMSwwLDEsMSwyLDAsMCw5LDEsMCwxLDAsMCwwLDAsNiwwLDAsMCwwLDAsMCwwLDIsMCwyLDAsMiwwIn19',
  steps: [
    // 1
    { hint: "A1 has only this room left: A1 A2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "C1 has only these rooms left: B1 C1, or none (it stays outside).\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "B2 has only this room left: B2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 4
    { hint: "B2 has only this room left: B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 5
    { hint: "C2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 6
    { hint: "D2 has only this room left: D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 7
    { hint: "E2 has only this room left: E2.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 8
    { hint: "C3 has only this room left: A3 B3 C3 A4 B4 C4 A5 B5 C5.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 9
    { hint: "D3 has only this room left: D3.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 10
    { hint: "E3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 11
    { hint: "B1 has only this room left: B1 C1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 12
    { hint: "C2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 13
    { hint: "D2 has only this room left: D2.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 14
    { hint: "E2 has only this room left: E2.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 15
    { hint: "A2 has only these rooms left: A1 A2, or none (it stays outside).\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 16
    { hint: "B2 has only this room left: B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 17
    { hint: "C2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 18
    { hint: "D2 has only this room left: D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 19
    { hint: "E2 has only this room left: E2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 20
    { hint: "F2 has only this room left: F1 F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 21
    { hint: "D3 has only this room left: D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 22
    { hint: "E3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 23
    { hint: "F3 has only this room left: F3.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 24
    { hint: "B5 has only these rooms left: A3 B3 C3 A4 B4 C4 A5 B5 C5, or none (it stays outside).\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 25
    { hint: "D5 has only these rooms left: C4 D4 E4 C5 D5 E5, or D4 E4 F4 D5 E5 F5, or none (it stays outside).\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 26
    { hint: "F5 has only these rooms left: D4 E4 F4 D5 E5 F5, or none (it stays outside).\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 27
    { hint: "B1 has only this room left: B1 C1.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 28
    { hint: "A1 has only this room left: A1 A2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 29
    { hint: "C3 has only this room left: A3 B3 C3 A4 B4 C4 A5 B5 C5.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[44,2]] },
    // 30
    { hint: "C4 has only this room left: A3 B3 C3 A4 B4 C4 A5 B5 C5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 31
    { hint: "D5 has only these rooms left: D4 E4 F4 D5 E5 F5, or none (it stays outside).\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 32
    { hint: "E4 has only this room left: D4 E4 F4 D5 E5 F5.\nEvery room that can hold E4 also holds F4: they share a room.",
      set: [[19,2]] },
    // 33
    { hint: "C4 has only this room left: A3 B3 C3 A4 B4 C4 A5 B5 C5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 34
    { hint: "C5 has only this room left: A3 B3 C3 A4 B4 C4 A5 B5 C5.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 35
    { hint: "E4 has only this room left: D4 E4 F4 D5 E5 F5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[52,2]] },
    // 36
    { hint: "E5 has only this room left: D4 E4 F4 D5 E5 F5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 37
    { hint: "E5 has only this room left: D4 E4 F4 D5 E5 F5.\nEvery room that can hold E5 also holds F5: they share a room.",
      set: [[24,2]] },
    // 38
    { hint: "F4 has only this room left: D4 E4 F4 D5 E5 F5.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: D1 E1.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB6 has only this room left: A6 B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 41
    { hint: "C6 has only this room left: C6 D6.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[27,2]] },
    // 42
    { hint: "D6 has only this room left: C6 D6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 43
    { hint: "E6 has only this room left: E6 F6.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A3 B3 C3 A4 B4 C4 A5 B5 C5.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
