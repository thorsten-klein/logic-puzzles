// Neibadomino, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neibadomino', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmVpYmFkb21pbm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIwLDAsMCwzLDAsMCwwLDIsNCwwLDAsMCwxLDAsMCwwLDIsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDIsMiwwLDAsMSIsInByZXNldCI6IjAwMDExMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: B1 B2.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 3
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 4
    { hint: "D1 has only this room left: D1 D2.\nEvery room that can hold D1 also holds D2: they share a room.",
      set: [[33,2]] },
    // 5
    { hint: "D2 has only this room left: D1 D2.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 6
    { hint: "D2 has only this room left: D1 D2.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 7
    { hint: "D2 has only this room left: D1 D2.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only these rooms left: none (it stays outside), or E2 E3.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: C2 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[13,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[16,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only this room left: B6 C6.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 27
    { hint: "C2 has only this room left: C2 C3.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[38,2]] },
    // 28
    { hint: "C3 has only this room left: C2 C3.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E2 E3.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only these rooms left: C4 C5, or none (it stays outside).\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 34
    { hint: "A3 has only this room left: A3 A4.\nEvery room that can hold A3 also holds A4: they share a room.",
      set: [[42,2]] },
    // 35
    { hint: "A4 has only this room left: A3 A4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[48,1]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B1 B2.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E2 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only these rooms left: C4 D4, or none (it stays outside).\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 45
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 46
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 47
    { hint: "F5 has only this room left: F5 F6.\nEvery room that can hold F5 also holds F6: they share a room.",
      set: [[59,2]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 49
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[55,1]] },
    // 50
    { hint: "B6 has only this room left: B6 C6.\nEvery room that can hold B6 also holds C6: they share a room.",
      set: [[26,2]] },
    // 51
    { hint: "C6 has only this room left: B6 C6.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 52
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 53
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: C4 C5.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 54
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
