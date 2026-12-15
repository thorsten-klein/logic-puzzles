// Light Up, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-up', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtdXAiLCJkIjp7InIiOjcsImMiOjcsImciOiIjLi4uLiMuLi4uMC4jLjEuLjIuMi4uLi4uLi4uLiMuIy4uMC4jLjEuLi4uMS4uLi4jIn19',
  steps: [
    // 1
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[3,2],[9,2],[11,2]] },
    // 2
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[27,2],[41,2],[33,2]] },
    // 3
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[4,2]] },
    // 4
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[6,2]] },
    // 5
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[8,2]] },
    // 6
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[7,1]] },
    // 7
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[21,2],[15,2]] },
    // 8
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[2,2]] },
    // 9
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[1,1]] },
    // 10
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[22,2]] },
    // 11
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[13,2]] },
    // 12
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[20,1]] },
    // 13
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[23,2]] },
    // 14
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[25,2]] },
    // 15
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[26,2]] },
    // 16
    { hint: "This 2 needs a bulb on every open side.",
      set: [[18,1]] },
    // 17
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[32,2],[39,2],[46,2]] },
    // 18
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[24,1]] },
    // 19
    { hint: "This 2 already has 2 bulbs next to it. The other sides get no bulb.",
      set: [[16,2]] },
    // 20
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[40,1]] },
    // 21
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[47,2]] },
    // 22
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[28,2]] },
    // 23
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[35,2]] },
    // 24
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[42,1]] },
    // 25
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[44,2]] },
    // 26
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[45,1]] },
    // 27
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[37,2]] },
    // 28
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
