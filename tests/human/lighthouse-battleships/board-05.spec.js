// Lighthouse Battleships, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouse-battleships', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZS1iYXR0bGVzaGlwcyIsImQiOnsibiI6MTAsImwiOiIwLDAsMCw0LDQsMiwwLDAsMCw3LDAsMCwwLDAsMCwyLDAsMCwwLDAsMCwwLDAsMCwzLDEsMSwzLDAsNiwwLDAsMCwzLDMsMCwwLDAsMCwwLDAsMiwwLDAsMCwwLDIsNCwwLDAsMCw0LDAsMCwwLDAsMCw2LDAsMCwzLDIsMCwwLDAsMCwyLDAsMCwwLDUsNCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDQsNCw2LDAsMCwwLDAsMCwwIiwiZyI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse.",
      set: [[2,2],[12,2],[13,2],[14,2]] },
    // 2
    { hint: "Ships never touch a lighthouse.",
      set: [[6,2],[16,2]] },
    // 3
    { hint: "Ships never touch a lighthouse.",
      set: [[8,2],[18,2],[19,2]] },
    // 4
    { hint: "Ships never touch a lighthouse.",
      set: [[23,2],[35,2]] },
    // 5
    { hint: "Ships never touch a lighthouse.",
      set: [[36,2]] },
    // 6
    { hint: "This lighthouse already sees its 0 ship cells. The rest is water.",
      set: [[20,2],[21,2],[22,2],[28,2],[45,2],[55,2],[65,2],[75,2],[85,2],[95,2]] },
    // 7
    { hint: "Ships never touch a lighthouse.",
      set: [[17,2],[37,2]] },
    // 8
    { hint: "This lighthouse already sees its 0 ship cells. The rest is water.",
      set: [[56,2],[76,2],[86,2],[96,2]] },
    // 9
    { hint: "Ships never touch a lighthouse.",
      set: [[38,2]] },
    // 10
    { hint: "Ships never touch a lighthouse.",
      set: [[39,2]] },
    // 11
    { hint: "Ships never touch a lighthouse.",
      set: [[32,2],[42,2],[43,2],[44,2]] },
    // 12
    { hint: "Ships never touch a lighthouse.",
      set: [[30,2],[31,2],[40,2],[50,2],[52,2]] },
    // 13
    { hint: "Ships never touch a lighthouse.",
      set: [[48,2],[58,2]] },
    // 14
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[49,1]] },
    // 15
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[1,2],[11,2],[81,2]] },
    // 16
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[10,1]] },
    // 17
    { hint: "Ships never touch a lighthouse.",
      set: [[62,2]] },
    // 18
    { hint: "This lighthouse sees 3 ship cells; they must fill the open cells.",
      set: [[53,1],[54,1],[59,1]] },
    // 19
    { hint: "Ships never touch a lighthouse.",
      set: [[67,2],[68,2]] },
    // 20
    { hint: "Ships never touch a lighthouse.",
      set: [[72,2]] },
    // 21
    { hint: "Ships never touch a lighthouse.",
      set: [[77,2]] },
    // 22
    { hint: "Ships never touch a lighthouse.",
      set: [[80,2]] },
    // 23
    { hint: "Ships never touch a lighthouse.",
      set: [[82,2]] },
    // 24
    { hint: "Ships never touch a lighthouse.",
      set: [[90,2]] },
    // 25
    { hint: "Ships never touch a lighthouse.",
      set: [[83,2]] },
    // 26
    { hint: "Ships never touch a lighthouse.",
      set: [[84,2],[94,2]] },
    // 27
    { hint: "This lighthouse sees 3 ship cells; they must fill the open cells.",
      set: [[97,1],[98,1],[99,1]] },
    // 28
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[64,2]] },
    // 29
    { hint: "This lighthouse sees 2 ship cells; they must fill the open cells.",
      set: [[74,1]] },
    // 30
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[63,2]] },
    // 31
    { hint: "This lighthouse sees 2 ship cells; they must fill the open cells.",
      set: [[73,1]] },
    // 32
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[69,1]] },
    // 33
    { hint: "This lighthouse already sees its 2 ship cells. The rest is water.",
      set: [[0,2]] },
    // 34
    { hint: "This lighthouse sees 3 ship cells; they must fill the open cells.",
      set: [[7,1]] },
    // 35
    { hint: "This lighthouse already sees its 2 ship cells. The rest is water.",
      set: [[87,2]] },
    // 36
    { hint: "Ships may not touch at a corner. This cell is water.",
      set: [[78,2]] },
    // 37
    { hint: "This lighthouse sees 4 ship cells; they must fill the open cells.",
      set: [[79,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
