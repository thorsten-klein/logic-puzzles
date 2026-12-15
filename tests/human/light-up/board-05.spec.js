// Light Up, board 05 (size 14), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-up', 5, {
  size: 14,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtdXAiLCJkIjp7InIiOjE0LCJjIjoxNCwiZyI6Ii4uLi4uLi4uLi4uLjAuLi4jLiMuLi4zLi4xLi4uLi40LiMuIy4uIy4uLi4yLi4jLi4uIzIuMi4jLi4uIy4uLiMuLi4uLi4uIyMuLjEuMS4uLi4uLi4jMDIuMi4jIyMuLi4uLi4uLiMjIy4jLiMwMC4uLi4uLi4wLjIuLiMjLi4uLi4uLjEuLi4jLi4uMS4jLjAjLi4uIy4uIy4uLi4jLi4xLiMuMi4uLi4uIy4uMS4uLiMuMS4uLjEuLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[26,2],[11,2],[13,2]] },
    // 2
    { hint: "This 4 needs a bulb on every open side.",
      set: [[17,1],[45,1],[30,1],[32,1]] },
    // 3
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[3,2]] },
    // 4
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[44,2],[58,2],[29,2],[28,2]] },
    // 5
    { hint: "This 2 needs a bulb on every open side.",
      set: [[57,1],[42,1]] },
    // 6
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[14,2],[0,2],[56,2],[70,2],[84,2],[98,2],[112,2],[126,2]] },
    // 7
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[100,2]] },
    // 8
    { hint: "This 2 needs a bulb on every open side.",
      set: [[88,1],[90,1]] },
    // 9
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[74,2],[60,2]] },
    // 10
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[76,2],[62,2],[48,2],[34,2],[20,2],[6,2]] },
    // 11
    { hint: "This 1 needs a bulb on every open side.",
      set: [[61,1]] },
    // 12
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[47,2]] },
    // 13
    { hint: "This 1 needs a bulb on every open side.",
      set: [[78,1]] },
    // 14
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[64,2],[79,2],[80,2],[81,2],[82,2],[83,2]] },
    // 15
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[95,2]] },
    // 16
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[96,2],[111,2]] },
    // 17
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[117,2],[119,2]] },
    // 18
    { hint: "This 2 needs a bulb on every open side.",
      set: [[134,1],[121,1]] },
    // 19
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[107,2],[135,2],[122,2]] },
    // 20
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[148,2],[133,2]] },
    // 21
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[130,2],[158,2],[143,2]] },
    // 22
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[49,1]] },
    // 23
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[73,1]] },
    // 24
    { hint: "This 2 already has 2 bulbs next to it. The other sides get no bulb.",
      set: [[101,2]] },
    // 25
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[159,1]] },
    // 26
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[146,2],[174,2],[161,2]] },
    // 27
    { hint: "This 1 needs a bulb on every open side.",
      set: [[131,1]] },
    // 28
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[129,2],[128,2],[127,2]] },
    // 29
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[187,2],[172,2]] },
    // 30
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[115,1]] },
    // 31
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[114,2],[113,2],[116,2]] },
    // 32
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[99,1]] },
    // 33
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[141,2],[155,2],[169,2]] },
    // 34
    { hint: "This 1 needs a bulb on every open side.",
      set: [[154,1]] },
    // 35
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[168,2],[182,2],[156,2]] },
    // 36
    { hint: "This 1 needs a bulb on every open side.",
      set: [[184,1]] },
    // 37
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[185,2],[186,2],[188,2],[189,2],[190,2],[191,2],[192,2],[193,2],[194,2],[195,2]] },
    // 38
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[147,1]] },
    // 39
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[105,2],[175,2]] },
    // 40
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[163,1]] },
    // 41
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[171,1]] },
    // 42
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[176,1]] },
    // 43
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[178,1]] },
    // 44
    { hint: "This 2 already has 2 bulbs next to it. The other sides get no bulb.",
      set: [[150,2],[165,2]] },
    // 45
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[180,2]] },
    // 46
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[151,1]] },
    // 47
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[137,2]] },
    // 48
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[1,2]] },
    // 49
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[15,1]] },
    // 50
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[2,2]] },
    // 51
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[4,2]] },
    // 52
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[5,2]] },
    // 53
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[7,2]] },
    // 54
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[9,2]] },
    // 55
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[10,2]] },
    // 56
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[8,1]] },
    // 57
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[19,2]] },
    // 58
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[21,1]] },
    // 59
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[23,2]] },
    // 60
    { hint: "This 3 needs a bulb on every open side.",
      set: [[36,1]] },
    // 61
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[37,2]] },
    // 62
    { hint: "This 2 needs a bulb on every open side.",
      set: [[65,1],[52,1]] },
    // 63
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[66,2],[94,2]] },
    // 64
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[67,2],[68,2],[69,2]] },
    // 65
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[24,1]] },
    // 66
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[39,2]] },
    // 67
    { hint: "This 2 needs a bulb on every open side.",
      set: [[54,1]] },
    // 68
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[40,2]] },
    // 69
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[41,1]] },
    // 70
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[27,2]] },
    // 71
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[97,1]] },
    // 72
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[125,2],[139,2],[153,2],[167,2],[181,2]] },
    // 73
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[138,1]] },
    // 74
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[166,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
