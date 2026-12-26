// Light Up, board 04 (size 12), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-up', 4, {
  size: 12,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtdXAiLCJkIjp7InIiOjEyLCJjIjoxMiwiZyI6Ii4uLi4uLi4uLi4uLi4uLjIuLiMuIy4uLi4uLi4uIy4uMi4jLjEuIy4uLiMuMS4uMS4uMjAjLi4uLiMjLi4uLi4uLi4jMS4uLi4uLiMjLi4uLi4uLi4jMC4uLi4wIzAuLjIuLiMuIy4uLjMuIy40LiMuLiMuLi4uLi4uLiMuMi4uMi4uLi4uLi4uLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 2 needs a bulb on every open side.",
      set: [[31,1],[33,1]] },
    // 2
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[19,2],[7,2],[43,2],[55,2],[30,2]] },
    // 3
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[21,2],[9,2],[45,2]] },
    // 4
    { hint: "This 1 needs a bulb on every open side.",
      set: [[56,1]] },
    // 5
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[54,2],[53,2]] },
    // 6
    { hint: "This 2 needs a bulb on every open side.",
      set: [[62,1],[49,1]] },
    // 7
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[37,2],[25,2],[13,2],[1,2],[61,2],[73,2],[48,2]] },
    // 8
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[74,2],[60,2],[63,2],[64,2],[65,2],[66,2]] },
    // 9
    { hint: "This 1 needs a bulb on every open side.",
      set: [[24,1]] },
    // 10
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[12,2],[0,2],[26,2],[27,2],[28,2]] },
    // 11
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[39,2]] },
    // 12
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[80,2],[69,2]] },
    // 13
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[98,2],[87,2]] },
    // 14
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[79,2],[103,2],[90,2]] },
    // 15
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[81,2],[94,2]] },
    // 16
    { hint: "This 3 needs a bulb on every open side.",
      set: [[117,1],[104,1],[106,1]] },
    // 17
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[116,2],[102,2]] },
    // 18
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[82,2],[70,2],[118,2],[130,2],[142,2]] },
    // 19
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[129,2],[141,2],[115,2],[119,2]] },
    // 20
    { hint: "This 4 needs a bulb on every open side.",
      set: [[97,1],[121,1],[108,1],[110,1]] },
    // 21
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[120,2],[132,2]] },
    // 22
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[122,2],[134,2]] },
    // 23
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[133,2]] },
    // 24
    { hint: "This 2 already has 2 bulbs next to it. The other sides get no bulb.",
      set: [[84,2]] },
    // 25
    { hint: "This 2 needs a bulb on every open side.",
      set: [[140,1],[127,1]] },
    // 26
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[139,2],[126,2]] },
    // 27
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[138,2],[137,2],[136,2],[135,2],[143,2]] },
    // 28
    { hint: "This 2 needs a bulb on every open side.",
      set: [[113,1],[124,1]] },
    // 29
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[112,2]] },
    // 30
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[100,2],[88,2]] },
    // 31
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[46,1]] },
    // 32
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[35,2],[59,2]] },
    // 33
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[71,1]] },
    // 34
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[83,2],[95,2]] },
    // 35
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[72,1]] },
    // 36
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[89,1]] },
    // 37
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[77,2],[41,2]] },
    // 38
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[40,1]] },
    // 39
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[16,2],[4,2]] },
    // 40
    { hint: "This 2 needs a bulb on every open side.",
      set: [[3,1],[14,1]] },
    // 41
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[2,2],[5,2],[6,2],[8,2],[10,2],[11,2]] },
    // 42
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[17,1]] },
    // 43
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[23,1]] },
    // 44
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[22,2]] },
    // 45
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[78,1]] },
    // 46
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[131,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
