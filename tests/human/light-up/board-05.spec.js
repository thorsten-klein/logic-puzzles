// Light Up, board 05 (size 14), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-up', 5, {
  size: 14,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtdXAiLCJkIjp7InIiOjE0LCJjIjoxNCwiZyI6Ii4uIy4uLi4uLjIuIy4uLi4zLiMuMC4uLi4uMi4uLi4uLi4xLi4uLi4uLi4uLiMuLi4uMC4uLiMwMS4uLi4uLjEuLi4uLi4uMjEuLi4uLi4uMDIuIyMuIyMuLi4xMC4xLi4uLi4uIy4wIy4uLiMjLiMjLjAjLi4uLi4uLjAxLi4uLi4uLiMuLi4uLi4jMTAuLi4yLi4uLjEuLi4uLi4uLi4uMS4uLi4uLi4wLi4uLi4wLjAuMS4uLi4xLiMuLi4uLi4jLi4iLCJwcmVzZXQiOiIwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "This 3 needs a bulb on every open side.",
      set: [[30,1],[15,1],[17,1]] },
    // 2
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[1,2],[29,2],[43,2],[57,2],[14,2]] },
    // 3
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[3,2],[31,2]] },
    // 4
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[44,2],[58,2],[28,2],[32,2],[33,2]] },
    // 5
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[6,2],[19,2],[21,2]] },
    // 6
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[36,2],[64,2],[49,2],[51,2]] },
    // 7
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[41,2],[69,2]] },
    // 8
    { hint: "This 2 needs a bulb on every open side.",
      set: [[85,1],[70,1]] },
    // 9
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[99,2],[113,2],[127,2]] },
    // 10
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[42,2]] },
    // 11
    { hint: "This 1 needs a bulb on every open side.",
      set: [[73,1]] },
    // 12
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[59,2],[74,2],[75,2],[76,2],[77,2],[78,2],[79,2]] },
    // 13
    { hint: "This 1 needs a bulb on every open side.",
      set: [[62,1]] },
    // 14
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[48,2],[90,2],[61,2],[60,2]] },
    // 15
    { hint: "This 1 needs a bulb on every open side.",
      set: [[35,1]] },
    // 16
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[7,2],[37,2],[38,2],[39,2],[40,2]] },
    // 17
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[66,2]] },
    // 18
    { hint: "This 2 needs a bulb on every open side.",
      set: [[95,1],[82,1]] },
    // 19
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[68,2],[96,2],[110,2]] },
    // 20
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[97,2]] },
    // 21
    { hint: "This 1 needs a bulb on every open side.",
      set: [[105,1]] },
    // 22
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[119,2],[133,2],[147,2],[106,2],[107,2]] },
    // 23
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[93,2]] },
    // 24
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[89,2],[117,2],[102,2]] },
    // 25
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[100,2],[128,2]] },
    // 26
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[137,2],[122,2]] },
    // 27
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[155,2],[142,2]] },
    // 28
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[183,2],[168,2],[170,2]] },
    // 29
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[189,2],[174,2],[176,2]] },
    // 30
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[163,2],[191,2],[178,2]] },
    // 31
    { hint: "This 1 needs a bulb on every open side.",
      set: [[185,1]] },
    // 32
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[171,2],[157,2],[143,2],[129,2]] },
    // 33
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[0,1]] },
    // 34
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[12,1]] },
    // 35
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[27,1]] },
    // 36
    { hint: "This 2 already has 2 bulbs next to it. The other sides get no bulb.",
      set: [[25,2]] },
    // 37
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[65,1]] },
    // 38
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[23,2],[121,2],[135,2],[149,2]] },
    // 39
    { hint: "This 2 needs a bulb on every open side.",
      set: [[8,1],[10,1]] },
    // 40
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[22,2],[5,2],[4,2]] },
    // 41
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[24,2],[52,2]] },
    // 42
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[47,1]] },
    // 43
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[46,2]] },
    // 44
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[53,1]] },
    // 45
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[98,1]] },
    // 46
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[125,1]] },
    // 47
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[138,2]] },
    // 48
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[182,1]] },
    // 49
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[154,2]] },
    // 50
    { hint: "This 1 needs a bulb on every open side.",
      set: [[126,1]] },
    // 51
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[130,2],[131,2]] },
    // 52
    { hint: "This 2 needs a bulb on every open side.",
      set: [[144,1],[146,1]] },
    // 53
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[116,2],[88,2],[158,2],[172,2]] },
    // 54
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[160,2],[188,2],[148,2]] },
    // 55
    { hint: "This 1 needs a bulb on every open side.",
      set: [[162,1]] },
    // 56
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[134,2],[120,2],[190,2],[164,2],[165,2],[166,2],[167,2]] },
    // 57
    { hint: "This 1 needs a bulb on every open side.",
      set: [[180,1]] },
    // 58
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[152,2],[194,2],[181,2]] },
    // 59
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[118,1]] },
    // 60
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[136,1]] },
    // 61
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[151,2]] },
    // 62
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[153,1]] },
    // 63
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[195,2]] },
    // 64
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[156,1]] },
    // 65
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[192,1]] },
    // 66
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[187,2]] },
    // 67
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[173,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
