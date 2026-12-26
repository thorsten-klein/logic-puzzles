// Kapetto, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kapetto', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2FwZXR0byIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMSwwLDYsMCwwLDAsMywwLDAsMCwwLDEsMCwwLDAsMCwwLDAsMiwzLDEsMCwzLDAsMSwwLDAsMCwwLDMsMSwxLDYsMCwwIn19',
  steps: [
    // 1
    { hint: "A1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "B1 has only this room left: B1.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 3
    { hint: "A3 has only this room left: A3.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 4
    { hint: "B3 has only these rooms left: none (it stays outside), or B3 B4.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 5
    { hint: "E3 has only these rooms left: D1 E1 D2 E2 D3 E3, or none (it stays outside).\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 6
    { hint: "B4 has only these rooms left: B3 B4, or A4 B4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 7
    { hint: "D4 has only this room left: D4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 8
    { hint: "D4 has only this room left: D4.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 9
    { hint: "E4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 10
    { hint: "B5 has only this room left: B5.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 11
    { hint: "B5 has only this room left: B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 12
    { hint: "C5 has only these rooms left: C3 C4 C5, or none (it stays outside).\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 13
    { hint: "A6 has only this room left: A4 A5 A6.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 14
    { hint: "B6 has only this room left: B6.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 15
    { hint: "C6 has only this room left: C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 16
    { hint: "A1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 17
    { hint: "B1 has only this room left: B1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 18
    { hint: "A3 has only this room left: A3.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 19
    { hint: "B2 has only these rooms left: A2 B2 C2, or B2 C2 D2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 20
    { hint: "A3 has only this room left: A3.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 21
    { hint: "D4 has only this room left: D4.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 22
    { hint: "E4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 23
    { hint: "B5 has only this room left: B5.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 24
    { hint: "D4 has only this room left: D4.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 25
    { hint: "E4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 26
    { hint: "B5 has only this room left: B5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 27
    { hint: "C6 has only this room left: C6.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 28
    { hint: "B2 has only these rooms left: A2 B2 C2, or B2 C2 D2.\nEvery room that can hold B2 also holds C2: they share a room.",
      set: [[6,2]] },
    // 29
    { hint: "C1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 30
    { hint: "C3 has only these rooms left: none (it stays outside), or C3 C4 C5.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 31
    { hint: "C1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 32
    { hint: "C2 has only these rooms left: A2 B2 C2, or B2 C2 D2.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[38,1]] },
    // 33
    { hint: "D1 has only these rooms left: D1 E1 D2 E2 D3 E3, or D1 E1 F1 D2 E2 F2.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 34
    { hint: "D6 has only this room left: D5 E5 F5 D6 E6 F6.\nEvery room that can hold D6 also holds E6: they share a room.",
      set: [[28,2]] },
    // 35
    { hint: "E6 has only this room left: D5 E5 F5 D6 E6 F6.\nEvery room that can hold E6 also holds F6: they share a room.",
      set: [[29,2]] },
    // 36
    { hint: "D1 has only these rooms left: D1 E1 D2 E2 D3 E3, or D1 E1 F1 D2 E2 F2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[33,2]] },
    // 37
    { hint: "C2 has only this room left: A2 B2 C2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 38
    { hint: "D2 has only these rooms left: D1 E1 D2 E2 D3 E3, or D1 E1 F1 D2 E2 F2.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[8,2]] },
    // 39
    { hint: "E1 has only these rooms left: D1 E1 D2 E2 D3 E3, or D1 E1 F1 D2 E2 F2.\nEvery room that can hold E1 also holds E2: they share a room.",
      set: [[34,2]] },
    // 40
    { hint: "C4 has only this room left: C3 C4 C5.\nEvery room that can hold C4 also holds C5: they share a room.",
      set: [[50,2]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: D1 E1 D2 E2 D3 E3.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 42
    { hint: "E2 has only this room left: D1 E1 D2 E2 D3 E3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 43
    { hint: "F1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 44
    { hint: "D2 has only this room left: D1 E1 D2 E2 D3 E3.\nEvery room that can hold D2 also holds D3: they share a room.",
      set: [[39,2]] },
    // 45
    { hint: "D3 has only this room left: D1 E1 D2 E2 D3 E3.\nEvery room that can hold D3 also holds E3: they share a room.",
      set: [[13,2]] },
    // 46
    { hint: "E2 has only this room left: D1 E1 D2 E2 D3 E3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[40,2]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A4 A5 A6.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only this room left: F2 F3 F4.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
