// Light Up, board 04 (size 12), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-up', 4, {
  size: 12,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtdXAiLCJkIjp7InIiOjEyLCJjIjoxMiwiZyI6Ii4uIy4xLi4uLiMuLi4uLi4uLi4jIy4uLi4uMS4uMC4uLi4uMDEuMC4uLiMwLi4uLi4uLi4zLi4uIzAuLjAuLi4uLi4xLiMuLi4uMS4jLi4uLi4uMS4uMDIuLi4xLi4uLi4uLi4jMS4uLiMuMTEuLi4uLjIuLjEuLi4uLiMxLi4uLi4uLi4uMC4uLi4xLjAuLiJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[17,2],[41,2],[28,2],[30,2]] },
    // 2
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[23,2],[47,2],[34,2]] },
    // 3
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[50,2],[37,2],[39,2]] },
    // 4
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[31,2],[55,2],[44,2]] },
    // 5
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[45,2],[58,2]] },
    // 6
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[48,2],[72,2],[61,2]] },
    // 7
    { hint: "This 1 needs a bulb on every open side.",
      set: [[24,1]] },
    // 8
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[12,2],[0,2],[25,2]] },
    // 9
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[98,2],[85,2]] },
    // 10
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[122,2],[133,2],[135,2]] },
    // 11
    { hint: "This 0 already has 0 bulbs next to it. The other sides get no bulb.",
      set: [[129,2],[140,2],[142,2]] },
    // 12
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[3,2]] },
    // 13
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[6,2]] },
    // 14
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[7,2]] },
    // 15
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[8,2]] },
    // 16
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[5,1]] },
    // 17
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[16,2]] },
    // 18
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[40,1]] },
    // 19
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[13,2]] },
    // 20
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[15,2]] },
    // 21
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[18,2]] },
    // 22
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[14,1]] },
    // 23
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[27,2]] },
    // 24
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[22,2]] },
    // 25
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[54,2]] },
    // 26
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[53,1]] },
    // 27
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[65,2],[77,2],[89,2]] },
    // 28
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[63,2]] },
    // 29
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[66,2]] },
    // 30
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[10,2]] },
    // 31
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[11,1]] },
    // 32
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[33,2]] },
    // 33
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[21,1]] },
    // 34
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[32,1]] },
    // 35
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[46,2]] },
    // 36
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[70,2]] },
    // 37
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[73,2]] },
    // 38
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[78,2]] },
    // 39
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[80,2]] },
    // 40
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[82,2]] },
    // 41
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[90,2]] },
    // 42
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[88,1]] },
    // 43
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[68,2]] },
    // 44
    { hint: "This 1 needs a bulb on every open side.",
      set: [[79,1]] },
    // 45
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[81,2]] },
    // 46
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[103,2],[92,2]] },
    // 47
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[94,2]] },
    // 48
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[97,2]] },
    // 49
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[104,2]] },
    // 50
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[102,1]] },
    // 51
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[113,2]] },
    // 52
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[106,2]] },
    // 53
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[71,2]] },
    // 54
    { hint: "This 1 needs a bulb on every open side.",
      set: [[95,1]] },
    // 55
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[93,2]] },
    // 56
    { hint: "This 1 already has 1 bulb next to it. The other sides get no bulb.",
      set: [[119,2]] },
    // 57
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[59,1]] },
    // 58
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[109,2]] },
    // 59
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[111,2]] },
    // 60
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[116,2]] },
    // 61
    { hint: "This 1 needs a bulb on every open side.",
      set: [[118,1]] },
    // 62
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[130,2]] },
    // 63
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[128,1]] },
    // 64
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[127,2],[126,2],[125,2],[131,2]] },
    // 65
    { hint: "This 2 needs a bulb on every open side.",
      set: [[115,1]] },
    // 66
    { hint: "This 1 needs a bulb on every open side.",
      set: [[138,1]] },
    // 67
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[137,2],[136,2]] },
    // 68
    { hint: "This 1 needs a bulb on every open side.",
      set: [[112,1]] },
    // 69
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[110,2]] },
    // 70
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[143,1]] },
    // 71
    { hint: "A bulb here would lead to a dead end (a dark cell or a broken number). So no bulb here.",
      set: [[49,2]] },
    // 72
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[51,1]] },
    // 73
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[75,2]] },
    // 74
    { hint: "This 3 already has 3 bulbs next to it. The other sides get no bulb.",
      set: [[64,2]] },
    // 75
    { hint: "This 1 needs a bulb on every open side.",
      set: [[62,1]] },
    // 76
    { hint: "This 2 needs a bulb on every open side.",
      set: [[99,1]] },
    // 77
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[96,2]] },
    // 78
    { hint: "This 1 needs a bulb on every open side.",
      set: [[120,1]] },
    // 79
    { hint: "This bulb lights these cells. No other bulb may go where it shines.",
      set: [[132,2],[121,2]] },
    // 80
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[1,1]] },
    // 81
    { hint: "This dark cell can only be lit from one place. A bulb goes there.",
      set: [[84,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
