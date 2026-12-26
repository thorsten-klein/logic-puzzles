// Kapetto, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kapetto', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia2FwZXR0byIsImQiOnsiciI6NywiYyI6NywiZyI6IjAsMCwxLDAsMCwwLDMsMiwyLDIsMCwyLDAsMCwwLDAsMCw2LDAsMCwwLDMsMCwwLDAsMCwwLDAsMCwxLDAsMSwwLDAsOSwyLDAsNiwwLDEsMSwwLDAsMCwwLDAsMywwLDAifX0',
  steps: [
    // 1
    { hint: "A1 has only these rooms left: none (it stays outside), or A1 A2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "C1 has only this room left: C1.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 3
    { hint: "C1 has only this room left: C1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 4
    { hint: "D1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 5
    { hint: "A2 has only these rooms left: A1 A2, or A2 A3.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 6
    { hint: "B2 has only these rooms left: B1 B2, or B2 B3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 7
    { hint: "F2 has only these rooms left: E2 F2, or none (it stays outside).\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[11,1]] },
    // 8
    { hint: "B5 has only this room left: B5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 9
    { hint: "B5 has only this room left: B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[25,1]] },
    // 10
    { hint: "C5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 11
    { hint: "D5 has only this room left: D5.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[27,1]] },
    // 12
    { hint: "E6 has only this room left: E6.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[33,1]] },
    // 13
    { hint: "E6 has only this room left: E6.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[34,1]] },
    // 14
    { hint: "F6 has only this room left: F6.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[35,1]] },
    // 15
    { hint: "A7 has only these rooms left: A6 A7, or none (it stays outside).\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[36,1]] },
    // 16
    { hint: "C1 has only this room left: C1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[44,1]] },
    // 17
    { hint: "D1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 18
    { hint: "F1 has only these rooms left: E1 F1 G1, or none (it stays outside).\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[47,1]] },
    // 19
    { hint: "D2 has only these rooms left: C2 D2, or none (it stays outside), or D2 E2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 20
    { hint: "F2 has only these rooms left: E2 F2, or none (it stays outside).\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[54,1]] },
    // 21
    { hint: "B5 has only this room left: B5.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[64,1]] },
    // 22
    { hint: "C5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[65,1]] },
    // 23
    { hint: "D5 has only this room left: D5.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[66,1]] },
    // 24
    { hint: "B5 has only this room left: B5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 25
    { hint: "C5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[72,1]] },
    // 26
    { hint: "D5 has only this room left: D5.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 27
    { hint: "E6 has only this room left: E6.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[74,1]] },
    // 28
    { hint: "F6 has only this room left: F6.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[75,1]] },
    // 29
    { hint: "G5 has only this room left: E3 F3 G3 E4 F4 G4 E5 F5 G5.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
    // 30
    { hint: "E6 has only this room left: E6.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[81,1]] },
    // 31
    { hint: "F6 has only this room left: F6.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
    // 32
    { hint: "G6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[83,1]] },
    // 33
    { hint: "C6 has only this room left: B6 C6 D6 B7 C7 D7.\nEvery room that can hold C6 also holds D6: they share a room.",
      set: [[32,2]] },
    // 34
    { hint: "C6 has only this room left: B6 C6 D6 B7 C7 D7.\nEvery room that can hold C6 also holds C7: they share a room.",
      set: [[79,2]] },
    // 35
    { hint: "C7 has only this room left: B6 C6 D6 B7 C7 D7.\nEvery room that can hold C7 also holds D7: they share a room.",
      set: [[38,2]] },
    // 36
    { hint: "D7 has only this room left: B6 C6 D6 B7 C7 D7.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[39,1]] },
    // 37
    { hint: "E7 has only this room left: E7 F7 G7.\nEvery room that can hold E7 also holds F7: they share a room.",
      set: [[40,2]] },
    // 38
    { hint: "F7 has only this room left: E7 F7 G7.\nEvery room that can hold F7 also holds G7: they share a room.",
      set: [[41,2]] },
    // 39
    { hint: "D6 has only this room left: B6 C6 D6 B7 C7 D7.\nEvery room that can hold D6 also holds D7: they share a room.",
      set: [[80,2]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: C2 D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: B3 C3 D3 B4 C4 D4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[15,1]] },
    // 43
    { hint: "D4 has only these rooms left: B3 C3 D3 B4 C4 D4, or none (it stays outside).\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 44
    { hint: "D3 has only this room left: B3 C3 D3 B4 C4 D4.\nEvery room that can hold D3 also holds D4: they share a room.",
      set: [[59,2]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 46
    { hint: "A4 has only this room left: A3 A4 A5.\nEvery room that can hold A4 also holds A5: they share a room.",
      set: [[63,2]] },
    // 47
    { hint: "A5 has only this room left: A3 A4 A5.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[70,1]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA6 has only this room left: A6 A7.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[30,1]] },
    // 49
    { hint: "A6 has only this room left: A6 A7.\nEvery room that can hold A6 also holds A7: they share a room.",
      set: [[77,2]] },
    // 50
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: E1 F1 G1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[46,1]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG1 has only this room left: E1 F1 G1.\nNo room that follows the rules can hold both G1 and G2: a wall goes between them.",
      set: [[48,1]] },
    // 52
    { hint: "G2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G2 and G3: a wall goes between them.",
      set: [[55,1]] },
    // 53
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 A2.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[49,1]] },
    // 54
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B1 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[50,1]] },
    // 55
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: C2 D2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[51,1]] },
    // 56
    { hint: "C2 has only this room left: C2 D2.\nEvery room that can hold C2 also holds D2: they share a room.",
      set: [[8,2]] },
    // 57
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E2 F2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
