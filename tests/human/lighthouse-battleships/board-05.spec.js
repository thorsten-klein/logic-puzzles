// Lighthouse Battleships, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouse-battleships', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZS1iYXR0bGVzaGlwcyIsImQiOnsibiI6MTAsImwiOiI3LDcsMCwwLDAsMCwwLDAsMCwwLDIsMCwwLDAsMCwwLDAsMCwwLDAsNCwwLDAsMCwwLDUsNCwwLDAsMCw0LDAsMCwwLDMsNSw0LDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDUsMiwwLDIsMCwwLDAsMCwwLDAsMCwwLDAsMiwwLDIsMCwwLDAsMiw0LDEsMCwwLDAsMCwxLDMsMCwyLDQsMSwwLDAsMCwwLDAsMCwwLDUsMCw0IiwiZyI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse.",
      set: [[11,2]] },
    // 2
    { hint: "Ships never touch a lighthouse.",
      set: [[2,2],[12,2]] },
    // 3
    { hint: "Ships never touch a lighthouse.",
      set: [[21,2]] },
    // 4
    { hint: "Ships never touch a lighthouse.",
      set: [[31,2]] },
    // 5
    { hint: "Ships never touch a lighthouse.",
      set: [[14,2],[15,2],[16,2],[24,2]] },
    // 6
    { hint: "Ships never touch a lighthouse.",
      set: [[17,2],[27,2],[37,2]] },
    // 7
    { hint: "Ships never touch a lighthouse.",
      set: [[40,2],[41,2]] },
    // 8
    { hint: "Ships never touch a lighthouse.",
      set: [[23,2],[33,2],[43,2],[44,2],[45,2]] },
    // 9
    { hint: "Ships never touch a lighthouse.",
      set: [[46,2]] },
    // 10
    { hint: "Ships never touch a lighthouse.",
      set: [[47,2]] },
    // 11
    { hint: "Ships never touch a lighthouse.",
      set: [[48,2],[49,2],[57,2],[67,2],[68,2],[69,2]] },
    // 12
    { hint: "Ships never touch a lighthouse.",
      set: [[50,2],[51,2],[52,2],[60,2],[62,2],[70,2],[72,2]] },
    // 13
    { hint: "Ships never touch a lighthouse.",
      set: [[80,2],[81,2],[82,2]] },
    // 14
    { hint: "Ships never touch a lighthouse.",
      set: [[63,2],[64,2],[74,2],[83,2]] },
    // 15
    { hint: "Ships never touch a lighthouse.",
      set: [[66,2],[76,2],[86,2]] },
    // 16
    { hint: "This lighthouse already sees its 0 ship cells. The rest is water.",
      set: [[75,2],[9,2],[19,2],[29,2],[39,2]] },
    // 17
    { hint: "This lighthouse sees 3 ship cells; they must fill the open cells.",
      set: [[22,1],[28,1],[90,1]] },
    // 18
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[13,2],[18,2]] },
    // 19
    { hint: "This lighthouse sees 3 ship cells; they must fill the open cells.",
      set: [[32,1],[38,1]] },
    // 20
    { hint: "This lighthouse already sees its 2 ship cells. The rest is water.",
      set: [[4,2],[54,2],[94,2]] },
    // 21
    { hint: "This lighthouse sees 6 ship cells; they must fill the open cells.",
      set: [[3,1],[5,1],[6,1],[7,1],[8,1]] },
    // 22
    { hint: "This lighthouse sees 6 ship cells; they must fill the open cells.",
      set: [[91,1]] },
    // 23
    { hint: "This lighthouse already sees its 3 ship cells. The rest is water.",
      set: [[56,2],[96,2]] },
    // 24
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[65,2]] },
    // 25
    { hint: "This lighthouse already sees its 1 ship cells. The rest is water.",
      set: [[53,2],[93,2]] },
    // 26
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[55,1]] },
    // 27
    { hint: "This lighthouse already sees its 4 ship cells. The rest is water.",
      set: [[95,2]] },
    // 28
    { hint: "This lighthouse already sees its 4 ship cells. The rest is water.",
      set: [[98,2]] },
    // 29
    { hint: "This lighthouse sees 4 ship cells; they must fill the open cells.",
      set: [[92,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
