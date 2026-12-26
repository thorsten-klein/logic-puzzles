// Light Up, board 03 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-up', 3, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtdXAiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6Ii4uLi4uLiMuMS4uLjEuLi4uLi4uLi4uIy4zLi4uIyMyLi4uLiMuLiMuLiMuIyMjLi4uLi4uIyMjLjMuLjIuLjAuLi4uMyMjLi4uMi4jLi4uLi4uLi4uLjEuLi4jLiMuLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "This 2 needs a bulb on every open side.",
      set: [[50,1],[61,1]] },
    // 2
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[40,2],[51,2],[52,2]] },
    // 3
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[41,2],[71,2],[81,2],[62,2]] },
    // 4
    { hint: "This 2 needs a bulb on every open side.",
      set: [[21,1],[32,1]] },
    // 5
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[11,2],[1,2],[20,2],[22,2]] },
    // 6
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[33,2],[34,2],[35,2]] },
    // 7
    { hint: "This 3 needs a bulb on every open side.",
      set: [[15,1],[24,1],[26,1]] },
    // 8
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[5,2],[14,2],[13,2],[16,2],[17,2],[18,2],[19,2]] },
    // 9
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[4,2]] },
    // 10
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[27,2],[28,2]] },
    // 11
    { hint: "This 1 needs a bulb on every open side.",
      set: [[2,1]] },
    // 12
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[0,2],[3,2]] },
    // 13
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[73,2],[64,2]] },
    // 14
    { hint: "This 3 needs a bulb on every open side.",
      set: [[58,1],[78,1],[67,1]] },
    // 15
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[48,2],[38,2],[59,2]] },
    // 16
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[77,2],[66,2],[65,2]] },
    // 17
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[88,2],[98,2],[79,2]] },
    // 18
    { hint: "This 2 needs a bulb on every open side.",
      set: [[84,1],[75,1]] },
    // 19
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[85,2],[95,2]] },
    // 20
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[94,2],[83,2],[82,2],[80,2],[86,2]] },
    // 21
    { hint: "This 1 needs a bulb on every open side.",
      set: [[97,1]] },
    // 22
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[96,2],[99,2]] },
    // 23
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[9,1]] },
    // 24
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[7,2]] },
    // 25
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[10,1]] },
    // 26
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[43,1]] },
    // 27
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[56,1]] },
    // 28
    { hint: "This 3 already has 3 bulbs next to it. The other sides get no bulb.",
      set: [[47,2]] },
    // 29
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[37,1]] },
    // 30
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[49,1]] },
    // 31
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[72,1]] },
    // 32
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[92,2]] },
    // 33
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[89,1]] },
    // 34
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
