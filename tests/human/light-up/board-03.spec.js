// Light Up, board 03 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-up', 3, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtdXAiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6Ii4uLi4uLi4yLi4yLi4uLiMuLi4uLi4uIy4uLi4uLjIuIzAuIy4uLjIwIyMuLi4uLi4uLi4uLi4uLjAjIzEuLi4wLiMjLiMuLi4uLi4zLi4uLi4uLjEuLi4uMS4uIy4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "This 2 needs a bulb on every open side.",
      set: [[20,1],[31,1]] },
    // 2
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[21,2],[22,2]] },
    // 3
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[11,2],[1,2]] },
    // 4
    { hint: "This 2 needs a bulb on every open side.",
      set: [[0,1]] },
    // 5
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[2,2],[3,2],[4,2],[5,2],[6,2]] },
    // 6
    { hint: "This 2 needs a bulb on every open side.",
      set: [[17,1],[8,1]] },
    // 7
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[18,2],[28,2],[38,2],[48,2],[9,2]] },
    // 8
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[27,2],[37,2],[47,2],[16,2],[19,2]] },
    // 9
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[43,2],[34,2]] },
    // 10
    { hint: "This 2 needs a bulb on every open side.",
      set: [[29,1],[49,1]] },
    // 11
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[26,2],[25,2],[24,2]] },
    // 12
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[46,2],[45,2],[44,2]] },
    // 13
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[50,2]] },
    // 14
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[56,2]] },
    // 15
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[54,2],[74,2],[63,2],[65,2]] },
    // 16
    { hint: "This 3 needs a bulb on every open side.",
      set: [[86,1],[75,1],[77,1]] },
    // 17
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[55,2],[85,2],[95,2],[73,2],[72,2],[71,2],[70,2]] },
    // 18
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[87,2],[97,2],[78,2],[79,2]] },
    // 19
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[96,2],[88,2]] },
    // 20
    { hint: "This 1 needs a bulb on every open side.",
      set: [[61,1]] },
    // 21
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[51,2],[81,2],[91,2],[62,2]] },
    // 22
    { hint: "This 1 needs a bulb on every open side.",
      set: [[99,1]] },
    // 23
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[98,2],[94,2],[93,2]] },
    // 24
    { hint: "This 1 needs a bulb on every open side.",
      set: [[83,1]] },
    // 25
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[53,2],[82,2],[80,2]] },
    // 26
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[14,1]] },
    // 27
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[13,2],[12,2]] },
    // 28
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[36,1]] },
    // 29
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[52,1]] },
    // 30
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[68,1]] },
    // 31
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[90,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
