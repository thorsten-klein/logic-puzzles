// Light Up, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-up', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtdXAiLCJkIjp7InIiOjUsImMiOjUsImciOiIwLi4uMC4uIy4uLiMuMi4uLjIuLjAuLi4jIn19',
  steps: [
    // 1
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[5,2],[1,2]] },
    // 2
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[9,2],[3,2]] },
    // 3
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[15,2],[21,2]] },
    // 4
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[2,1]] },
    // 5
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[6,1]] },
    // 6
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[8,1]] },
    // 7
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[10,1]] },
    // 8
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[12,1]] },
    // 9
    { hint: "This 2 already has 2 bulbs next to it. The other sides get no bulb.",
      set: [[18,2],[14,2]] },
    // 10
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[19,1]] },
    // 11
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[16,1]] },
    // 12
    { hint: "This 2 already has 2 bulbs next to it. The other sides get no bulb.",
      set: [[22,2]] },
    // 13
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
