// Furisuri, board 05 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('furisuri', 5, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZnVyaXN1cmkiLCJkIjp7InIiOjUsImMiOjUsImciOiIwLDAsMSwwLDAsMCwwLDEsMSwwLDAsMCwwLDAsMCwwLDAsMCwwLDEsMCwxLDAsMCwwIiwieCI6IjAwMDAwMTAwMDAwMTAxMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "C2 has only these rooms left: B1 B2 C2, or B2 C2 C3, or C2 C3 C4.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 2
    { hint: "C2 has only these rooms left: B1 B2 C2, or B2 C2 C3, or C2 C3 C4.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 3
    { hint: "A3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 4
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: A1 B1 C1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 5
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 6
    { hint: "D2 has only these rooms left: D1 D2 E2, or E1 D2 E2, or D2 E2 E3.\nEvery room that can hold D2 also holds E2: they share a room.",
      set: [[7,2]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 8
    { hint: "C2 has only this room left: C2 C3 C4.\nEvery room that can hold C2 also holds C3: they share a room.",
      set: [[27,2]] },
    // 9
    { hint: "C3 has only this room left: C2 C3 C4.\nEvery room that can hold C3 also holds C4: they share a room.",
      set: [[32,2]] },
    // 10
    { hint: "C4 has only this room left: C2 C3 C4.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 11
    { hint: "C4 has only this room left: C2 C3 C4.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 12
    { hint: "C4 has only this room left: C2 C3 C4.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only these rooms left: none (it stays outside), or A4 A5 B5.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 15
    { hint: "D4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
    // 16
    { hint: "E4 has only these rooms left: E3 E4 E5, or E4 D5 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[39,2]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: E4 D5 E5.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: A1 B1 C1.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: A4 A5 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 22
    { hint: "E2 has only this room left: D2 E2 E3.\nEvery room that can hold E2 also holds E3: they share a room.",
      set: [[29,2]] },
    // 23
    { hint: "E3 has only this room left: D2 E2 E3.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[34,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
