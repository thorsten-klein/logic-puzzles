// Square Jam, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('square-jam', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJlLWphbSIsImQiOnsiciI6NywiYyI6NywiZyI6IjAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMiwyLDAsMCwwLDAsMCwwLDAsMywwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwzLDAsMCwwLDAsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "A3 has only this room left: A2 B2 A3 B3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[56,1]] },
    // 2
    { hint: "A3 has only this room left: A2 B2 A3 B3.\nEvery room that can hold A3 also holds B3: they share a room.",
      set: [[12,2]] },
    // 3
    { hint: "B3 has only this room left: A2 B2 A3 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 4
    { hint: "B3 has only this room left: A2 B2 A3 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[57,1]] },
    // 5
    { hint: "B4 has only these rooms left: A4 B4 C4 A5 B5 C5 A6 B6 C6, or B4 C4 D4 B5 C5 D5 B6 C6 D6.\nEvery room that can hold B4 also holds C4: they share a room.",
      set: [[19,2]] },
    // 6
    { hint: "C4 has only these rooms left: A4 B4 C4 A5 B5 C5 A6 B6 C6, or B4 C4 D4 B5 C5 D5 B6 C6 D6.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
    // 7
    { hint: "B4 has only these rooms left: A4 B4 C4 A5 B5 C5 A6 B6 C6, or B4 C4 D4 B5 C5 D5 B6 C6 D6.\nEvery room that can hold B4 also holds B5: they share a room.",
      set: [[64,2]] },
    // 8
    { hint: "B5 has only these rooms left: A4 B4 C4 A5 B5 C5 A6 B6 C6, or B4 C4 D4 B5 C5 D5 B6 C6 D6.\nEvery room that can hold B5 also holds C5: they share a room.",
      set: [[25,2]] },
    // 9
    { hint: "C7 has only these rooms left: B6 C6 B7 C7, or C7.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[38,1]] },
    // 10
    { hint: "C4 has only these rooms left: A4 B4 C4 A5 B5 C5 A6 B6 C6, or B4 C4 D4 B5 C5 D5 B6 C6 D6.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[65,2]] },
    // 11
    { hint: "B5 has only these rooms left: A4 B4 C4 A5 B5 C5 A6 B6 C6, or B4 C4 D4 B5 C5 D5 B6 C6 D6.\nEvery room that can hold B5 also holds B6: they share a room.",
      set: [[71,2]] },
    // 12
    { hint: "A7 has only this room left: A7.\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[36,1]] },
    // 13
    { hint: "B7 has only this room left: B7.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[37,1]] },
    // 14
    { hint: "A7 has only this room left: A7.\nNo room that follows the rules can hold both A6 and A7: a wall goes between them.",
      set: [[77,1]] },
    // 15
    { hint: "B7 has only this room left: B7.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[78,1]] },
    // 16
    { hint: "C7 has only this room left: C7.\nNo room that follows the rules can hold both C6 and C7: a wall goes between them.",
      set: [[79,1]] },
    // 17
    { hint: "B6 has only these rooms left: A4 B4 C4 A5 B5 C5 A6 B6 C6, or B4 C4 D4 B5 C5 D5 B6 C6 D6.\nEvery room that can hold B6 also holds C6: they share a room.",
      set: [[31,2]] },
    // 18
    { hint: "C5 has only these rooms left: A4 B4 C4 A5 B5 C5 A6 B6 C6, or B4 C4 D4 B5 C5 D5 B6 C6 D6.\nEvery room that can hold C5 also holds C6: they share a room.",
      set: [[72,2]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 20
    { hint: "A1 has only this room left: A1.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[42,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 22
    { hint: "B2 has only these rooms left: A2 B2 A3 B3, or B2.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 23
    { hint: "B1 has only this room left: B1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[43,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only these rooms left: C1 D1 E1 C2 D2 E2 C3 D3 E3, or E1.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only these rooms left: C1 D1 E1 C2 D2 E2 C3 D3 E3, or E2.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[10,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: A4 B4 C4 A5 B5 C5 A6 B6 C6.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[20,1]] },
    // 27
    { hint: "C5 has only this room left: A4 B4 C4 A5 B5 C5 A6 B6 C6.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 28
    { hint: "C6 has only this room left: A4 B4 C4 A5 B5 C5 A6 B6 C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 29
    { hint: "D6 has only these rooms left: D4 E4 F4 D5 E5 F5 D6 E6 F6, or D5 E5 F5 D6 E6 F6 D7 E7 F7.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[33,2]] },
    // 30
    { hint: "E6 has only these rooms left: D4 E4 F4 D5 E5 F5 D6 E6 F6, or D5 E5 F5 D6 E6 F6 D7 E7 F7.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[34,2]] },
    // 31
    { hint: "G6 has only this room left: G6.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[35,1]] },
    // 32
    { hint: "G7 has only this room left: G7.\nNo room that follows the rules can hold both F7 and G7: a wall goes between them.",
      set: [[41,1]] },
    // 33
    { hint: "G6 has only this room left: G6.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
    // 34
    { hint: "G6 has only this room left: G6.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[83,1]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only these rooms left: C1 D1 E1 C2 D2 E2 C3 D3 E3, or D3 E3 D4 E4.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[16,1]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only this room left: F3 G3 F4 G4.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[22,1]] },
    // 37
    { hint: "D6 has only this room left: D5 E5 F5 D6 E6 F6 D7 E7 F7.\nEvery room that can hold D6 also holds D7: they share a room.",
      set: [[80,2]] },
    // 38
    { hint: "D7 has only this room left: D5 E5 F5 D6 E6 F6 D7 E7 F7.\nEvery room that can hold D7 also holds E7: they share a room.",
      set: [[39,2]] },
    // 39
    { hint: "E7 has only this room left: D5 E5 F5 D6 E6 F6 D7 E7 F7.\nEvery room that can hold E7 also holds F7: they share a room.",
      set: [[40,2]] },
    // 40
    { hint: "E6 has only this room left: D5 E5 F5 D6 E6 F6 D7 E7 F7.\nEvery room that can hold E6 also holds E7: they share a room.",
      set: [[81,2]] },
    // 41
    { hint: "F6 has only this room left: D5 E5 F5 D6 E6 F6 D7 E7 F7.\nEvery room that can hold F6 also holds F7: they share a room.",
      set: [[82,2]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF5 has only this room left: D5 E5 F5 D6 E6 F6 D7 E7 F7.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[29,1]] },
    // 43
    { hint: "F4 has only these rooms left: F3 G3 F4 G4, or F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[68,1]] },
    // 44
    { hint: "G5 has only this room left: G5.\nNo room that follows the rules can hold both G4 and G5: a wall goes between them.",
      set: [[69,1]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: F1 G1 F2 G2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[54,1]] },
    // 46
    { hint: "G2 has only this room left: F1 G1 F2 G2.\nNo room that follows the rules can hold both G2 and G3: a wall goes between them.",
      set: [[55,1]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 48
    { hint: "D4 has only this room left: D4.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[59,1]] },
    // 49
    { hint: "E4 has only this room left: E4.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[60,1]] },
    // 50
    { hint: "D4 has only this room left: D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[66,1]] },
    // 51
    { hint: "E4 has only this room left: E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
