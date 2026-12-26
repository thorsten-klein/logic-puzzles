// Heki, board 01 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heki', 1, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGVraSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwwLDAsMiwwLDIsMCwyLDAsMCwwLDAsMywzLDIsMiwwLDAsMCwwLDAsMCwwLDMsMCwwLDMsMCw0LDAsMiwyLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "F1 has only these rooms left: E1 F1 F2 E3 F3 F4, or F1 C2 D2 E2 F2 E3, or F1 C2 D2 E2 F2 D3.\nEvery room that can hold F1 also holds F2: they share a room.",
      set: [[35,2]] },
    // 2
    { hint: "E2 has only these rooms left: F1 C2 D2 E2 F2 E3, or F1 C2 D2 E2 F2 D3.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 3
    { hint: "E2 has only these rooms left: F1 C2 D2 E2 F2 E3, or F1 C2 D2 E2 F2 D3.\nEvery room that can hold E2 also holds F2: they share a room.",
      set: [[9,2]] },
    // 4
    { hint: "F1 has only these rooms left: F1 C2 D2 E2 F2 E3, or F1 C2 D2 E2 F2 D3.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 5
    { hint: "F3 has only this room left: E3 F3 F4 E5 F5 F6.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 6
    { hint: "F3 has only this room left: E3 F3 F4 E5 F5 F6.\nEvery room that can hold F3 also holds F4: they share a room.",
      set: [[47,2]] },
    // 7
    { hint: "F4 has only this room left: E3 F3 F4 E5 F5 F6.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 8
    { hint: "F4 has only this room left: E3 F3 F4 E5 F5 F6.\nEvery room that can hold F4 also holds F5: they share a room.",
      set: [[53,2]] },
    // 9
    { hint: "F5 has only this room left: E3 F3 F4 E5 F5 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 10
    { hint: "F6 has only this room left: E3 F3 F4 E5 F5 F6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 11
    { hint: "No room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 12
    { hint: "No room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 13
    { hint: "Every room that can hold A1 also holds B1: they share a room.",
      set: [[0,2]] },
    // 14
    { hint: "D2 has only these rooms left: F1 C2 D2 E2 F2 E3, or F1 C2 D2 E2 F2 D3.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 15
    { hint: "C1 has only these rooms left: A1 B1 C1 D1 A2 C2, or A1 B1 C1 D1 E1 A2, or A1 B1 C1 D1 E1 C2.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 16
    { hint: "D2 has only these rooms left: F1 C2 D2 E2 F2 E3, or F1 C2 D2 E2 F2 D3.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[8,2]] },
    // 17
    { hint: "Every room that can hold B2 also holds B3: they share a room.",
      set: [[37,2]] },
    // 18
    { hint: "Every room that can hold C3 also holds C4: they share a room.",
      set: [[44,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 B1 C1 D1 E1 A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 B3 C3 C4 B5 C5.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[6,1]] },
    // 21
    { hint: "Every room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4 B4 A5 A6 B6.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B2 B3 C3 C4 B5 C5.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: A3 A4 B4 A5 A6 B6.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: B2 B3 C3 C4 B5 C5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 26
    { hint: "C3 has only these rooms left: A1 B1 B2 B3 C3 C4, or B2 B3 C3 C4 B5 C5.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 27
    { hint: "Every room that can hold D4 also holds D5: they share a room.",
      set: [[51,2]] },
    // 28
    { hint: "Every room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 29
    { hint: "E5 has only these rooms left: E3 E4 E5 C6 D6 E6, or E3 F3 F4 E5 F5 F6.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A3 A4 B4 A5 A6 B6.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 31
    { hint: "A4 has only these rooms left: A2 A3 A4 B4 A5 A6, or A2 A3 A4 B4 B5 B6, or A3 A4 B4 A5 A6 B6.\nEvery room that can hold A4 also holds B4: they share a room.",
      set: [[15,2]] },
    // 32
    { hint: "B3 has only these rooms left: A1 B1 B2 B3 C3 C4, or B2 B3 C3 C4 B5 C5.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 33
    { hint: "B3 has only these rooms left: A1 B1 B2 B3 C3 C4, or B2 B3 C3 C4 B5 C5.\nEvery room that can hold B3 also holds C3: they share a room.",
      set: [[11,2]] },
    // 34
    { hint: "A5 has only these rooms left: A2 A3 A4 B4 A5 A6, or A3 A4 B4 A5 A6 B6.\nEvery room that can hold A5 also holds A6: they share a room.",
      set: [[54,2]] },
    // 35
    { hint: "Every room that can hold D4 also holds E4: they share a room.",
      set: [[18,2]] },
    // 36
    { hint: "E5 has only this room left: E3 F3 F4 E5 F5 F6.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 37
    { hint: "E5 has only this room left: E3 F3 F4 E5 F5 F6.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 38
    { hint: "E5 has only this room left: E3 F3 F4 E5 F5 F6.\nEvery room that can hold E5 also holds F5: they share a room.",
      set: [[24,2]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: B2 B3 C3 C4 B5 C5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 40
    { hint: "C5 has only this room left: B2 B3 C3 C4 B5 C5.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 41
    { hint: "C6 has only this room left: D4 E4 D5 C6 D6 E6.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[27,2]] },
    // 42
    { hint: "D3 has only this room left: F1 C2 D2 E2 F2 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 43
    { hint: "E4 has only this room left: D4 E4 D5 C6 D6 E6.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 44
    { hint: "D5 has only this room left: D4 E4 D5 C6 D6 E6.\nEvery room that can hold D5 also holds D6: they share a room.",
      set: [[57,2]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 C1 D1 E1 A2.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 46
    { hint: "B1 has only these rooms left: A1 B1 C1 D1 A2 C2, or A1 B1 C1 D1 E1 A2, or A1 B1 C1 D1 E1 C2.\nEvery room that can hold B1 also holds C1: they share a room.",
      set: [[1,2]] },
    // 47
    { hint: "C4 has only this room left: B2 B3 C3 C4 B5 C5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: A1 B1 C1 D1 E1 A2.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 49
    { hint: "D1 has only this room left: A1 B1 C1 D1 E1 A2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 50
    { hint: "C2 has only these rooms left: F1 C2 D2 E2 F2 E3, or F1 C2 D2 E2 F2 D3.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[7,2]] },
    // 51
    { hint: "A1 has only this room left: A1 B1 C1 D1 E1 A2.\nEvery room that can hold A1 also holds A2: they share a room.",
      set: [[30,2]] },
    // 52
    { hint: "A2 has only this room left: A1 B1 C1 D1 E1 A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 53
    { hint: "B4 has only this room left: A3 A4 B4 A5 A6 B6.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 54
    { hint: "B5 has only this room left: B2 B3 C3 C4 B5 C5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 55
    { hint: "B5 has only this room left: B2 B3 C3 C4 B5 C5.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[21,2]] },
    // 56
    { hint: "A6 has only this room left: A3 A4 B4 A5 A6 B6.\nEvery room that can hold A6 also holds B6: they share a room.",
      set: [[25,2]] },
    // 57
    { hint: "A4 has only this room left: A3 A4 B4 A5 A6 B6.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[48,2]] },
    // 58
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: F1 C2 D2 E2 F2 D3.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
