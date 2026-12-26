// Neibadomino, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neibadomino', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibmVpYmFkb21pbm8iLCJkIjp7InIiOjUsImMiOjUsImciOiIwLDAsMiwwLDAsMCwxLDAsMCwwLDAsMSwwLDMsMiwwLDAsMCwwLDAsMSwxLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 3
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: C1 D1.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 4
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 5
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: B2 B3.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only these rooms left: none (it stays outside), or D2 D3.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only this room left: B2 B3.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only these rooms left: E3 E4, or none (it stays outside), or E4 E5.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: A5 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[20,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 18
    { hint: "B2 has only this room left: B2 B3.\nEvery room that can hold B2 also holds B3: they share a room.",
      set: [[26,2]] },
    // 19
    { hint: "B3 has only this room left: B2 B3.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: C1 D1.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 21
    { hint: "C1 has only this room left: C1 D1.\nEvery room that can hold C1 also holds D1: they share a room.",
      set: [[2,2]] },
    // 22
    { hint: "D1 has only this room left: C1 D1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only these rooms left: D2 D3, or D3 D4.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: E3 E4.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[29,1]] },
    // 28
    { hint: "E3 has only this room left: E3 E4.\nEvery room that can hold E3 also holds E4: they share a room.",
      set: [[34,2]] },
    // 29
    { hint: "E4 has only this room left: E3 E4.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD3 has only this room left: D2 D3.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[35,1]] },
    // 36
    { hint: "A5 has only this room left: A5 B5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[16,2]] },
    // 37
    { hint: "B4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
