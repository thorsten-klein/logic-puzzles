// Light Up, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-up', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtdXAiLCJkIjp7InIiOjcsImMiOjcsImciOiIjIy4wLi4jLiMuLi4jIy4uLi4uLiMuLi4uLi4uIy4uLi4uLiMxLi4uMS4jLi4xLjEwIn19',
  steps: [
    // 1
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[10,2],[2,2],[4,2]] },
    // 2
    { hint: "This 1 needs a bulb on every open side.",
      set: [[46,1]] },
    // 3
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[39,2],[32,2],[25,2],[18,2],[11,2]] },
    // 4
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[38,2],[44,2]] },
    // 5
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[41,2]] },
    // 6
    { hint: "This 1 needs a bulb on every open side.",
      set: [[33,1]] },
    // 7
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[26,2],[19,2],[31,2],[30,2],[29,2],[34,2]] },
    // 8
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[5,1]] },
    // 9
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[27,1]] },
    // 10
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[24,2],[23,2],[22,2],[21,2]] },
    // 11
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[43,1]] },
    // 12
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[37,2]] },
    // 13
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[17,1]] },
    // 14
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[16,2],[15,2],[14,2]] },
    // 15
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[9,1]] },
    // 16
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
