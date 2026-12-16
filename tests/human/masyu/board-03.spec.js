// Masyu, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjcsImMiOjcsImsiOiIuLmIuLi4uLi4udy53dy4udy4uLi53Li4uLncudy4ud3cuLi4uLi4uLncuLi4uLi4uIiwibiI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[44,1],[51,1]] },
    // 2
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2],[8,2]] },
    // 3
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[45,1],[52,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 5
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[0,1],[1,1]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[2,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 10
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[48,1],[55,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 13
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[47,1],[54,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 18
    { hint: "A white pearl goes straight through.",
      set: [[58,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[14,2]] },
    // 20
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[56,1],[63,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 22
    { hint: "A white pearl goes straight through.",
      set: [[70,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 24
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[76,1],[83,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 27
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 29
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[17,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[6,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 36
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 39
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[22,1],[23,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 43
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[21,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 45
    { hint: "A white pearl goes straight through.",
      set: [[74,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2],[28,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 48
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[66,1],[73,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2]] },
    // 51
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[33,2]] },
    // 52
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[82,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 57
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[80,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 60
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[79,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 62
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 65
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[71,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 69
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[30,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
