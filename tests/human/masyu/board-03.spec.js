// Masyu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjcsImMiOjcsImsiOiIuLi53Li4uLi4uLnd3LmIuLncudy5iLi4uLi4uLi53dy53Li4udy4uLi4uLi4uLncuIiwibiI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAiLCJwcmVzZXQiOiIwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[2,1],[3,1]] },
    // 2
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 4
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[9,1],[10,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 6
    { hint: "A white pearl goes straight through.",
      set: [[11,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2],[54,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[55,2]] },
    // 11
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[12,1],[13,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2],[57,2]] },
    // 13
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[16,1],[17,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 16
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[63,1],[70,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 18
    { hint: "The black pearl leaves the other way.",
      set: [[56,2]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 21
    { hint: "A black pearl goes straight through the next cell.",
      set: [[42,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[6,2]] },
    // 24
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[19,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2]] },
    // 26
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[40,1],[41,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 29
    { hint: "Suppose B1–C1 gets a line.\nNow the loop does not turn before or after the white pearl at D1. So B1–C1 gets a cross.",
      set: [[1,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2],[51,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 35
    { hint: "A white pearl goes straight through.",
      set: [[59,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2],[15,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2],[65,2]] },
    // 40
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[25,1],[26,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2]] },
    // 43
    { hint: "A white pearl goes straight through.",
      set: [[27,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2],[73,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2],[67,2]] },
    // 47
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[31,1],[32,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2],[78,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 54
    { hint: "Suppose E5–F5 gets a line.\nThen F5–G5 gets a line: a white pearl goes straight through.\nNow the loop does not turn before or after the white pearl at D5. So E5–F5 gets a cross.",
      set: [[28,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 56
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[68,1],[75,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 63
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[33,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
