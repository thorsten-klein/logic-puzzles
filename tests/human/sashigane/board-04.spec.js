// Sashigane, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashigane', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlnYW5lIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiMCwwLDAsNDIsMCw0MSwwLDUsMCw0MiwwLDAsMCwwLDQzLDAsMCwwLDAsNDMsMCwwLDAsMCwwLDQzLDAsMCwwLDAsOCwwLDAsMCw0MiwwIn19',
  steps: [
    // 1
    { hint: "B2 has only these rooms left: B1 B2 C2 D2, or B2 C2 D2 B3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 2
    { hint: "D2 has only these rooms left: B1 B2 C2 D2, or C1 C2 D2, or B2 C2 D2 B3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 3
    { hint: "D2 has only these rooms left: B1 B2 C2 D2, or C1 C2 D2, or B2 C2 D2 B3.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 4
    { hint: "D2 has only these rooms left: B1 B2 C2 D2, or C1 C2 D2, or B2 C2 D2 B3.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 5
    { hint: "B2 has only these rooms left: B1 B2 C2 D2, or B2 C2 D2 B3.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[6,2]] },
    // 6
    { hint: "C2 has only these rooms left: B1 B2 C2 D2, or B2 C2 D2 B3.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 7
    { hint: "C2 has only these rooms left: B1 B2 C2 D2, or B2 C2 D2 B3.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 8
    { hint: "C2 has only these rooms left: B1 B2 C2 D2, or B2 C2 D2 B3.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[7,2]] },
    // 9
    { hint: "No room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 10
    { hint: "No room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 11
    { hint: "No room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 12
    { hint: "No room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 13
    { hint: "No room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 14
    { hint: "No room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 15
    { hint: "No room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 16
    { hint: "No room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 17
    { hint: "No room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 18
    { hint: "No room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 19
    { hint: "No room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 20
    { hint: "Every room that can hold C3 also holds D3: they share a room.",
      set: [[12,2]] },
    // 21
    { hint: "Every room that can hold B4 also holds C4: they share a room.",
      set: [[16,2]] },
    // 22
    { hint: "Every room that can hold B5 also holds C5: they share a room.",
      set: [[21,2]] },
    // 23
    { hint: "No room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 24
    { hint: "Every room that can hold C4 also holds D4: they share a room.",
      set: [[17,2]] },
    // 25
    { hint: "No room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 26
    { hint: "Every room that can hold D3 also holds E3: they share a room.",
      set: [[13,2]] },
    // 27
    { hint: "E1 has only these rooms left: E1 E2 C3 D3 E3, or E1 E2 F2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 28
    { hint: "Every room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 29
    { hint: "Every room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 30
    { hint: "Every room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 31
    { hint: "E2 has only this room left: E1 E2 C3 D3 E3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 32
    { hint: "E2 has only this room left: E1 E2 C3 D3 E3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[40,2]] },
    // 33
    { hint: "E3 has only this room left: E1 E2 C3 D3 E3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 34
    { hint: "E3 has only this room left: E1 E2 C3 D3 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 35
    { hint: "Every room that can hold F2 also holds F3: they share a room.",
      set: [[41,2]] },
    // 36
    { hint: "Every room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A1 B1 C1 D1 A2 A3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 C1 D1 A2 A3.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 39
    { hint: "B2 has only this room left: B2 C2 D2 B3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A1 B1 C1 D1 A2 A3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 41
    { hint: "B6 has only this room left: A4 A5 A6 B6 C6 D6 E6.\nEvery room that can hold B6 also holds C6: they share a room.",
      set: [[26,2]] },
    // 42
    { hint: "C6 has only this room left: A4 A5 A6 B6 C6 D6 E6.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 43
    { hint: "C6 has only this room left: A4 A5 A6 B6 C6 D6 E6.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[27,2]] },
    // 44
    { hint: "D6 has only this room left: A4 A5 A6 B6 C6 D6 E6.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 45
    { hint: "C5 has only these rooms left: F1 F2 F3 F4 B5 C5 D5 E5 F5, or E4 B5 C5 D5 E5, or B5 C5 D5 E5 F5 F6.\nEvery room that can hold C5 also holds D5: they share a room.",
      set: [[22,2]] },
    // 46
    { hint: "D4 has only these rooms left: F1 F2 F3 B4 C4 D4 E4 F4, or B4 C4 D4 E4 E5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 47
    { hint: "D4 has only these rooms left: F1 F2 F3 B4 C4 D4 E4 F4, or B4 C4 D4 E4 E5.\nEvery room that can hold D4 also holds E4: they share a room.",
      set: [[18,2]] },
    // 48
    { hint: "D5 has only these rooms left: F1 F2 F3 F4 B5 C5 D5 E5 F5, or B5 C5 D5 E5 F5 F6.\nEvery room that can hold D5 also holds E5: they share a room.",
      set: [[23,2]] },
    // 49
    { hint: "E4 has only this room left: F1 F2 F3 B4 C4 D4 E4 F4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 50
    { hint: "E4 has only this room left: F1 F2 F3 B4 C4 D4 E4 F4.\nEvery room that can hold E4 also holds F4: they share a room.",
      set: [[19,2]] },
    // 51
    { hint: "F4 has only this room left: F1 F2 F3 B4 C4 D4 E4 F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
