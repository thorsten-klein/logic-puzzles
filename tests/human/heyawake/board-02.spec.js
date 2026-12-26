// Heyawake, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyawake', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGV5YXdha2UiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMDAxMDEwMTAxMDIwMDAzMDMwNDA1MDIwNjAzMDMwNDA1MDcwNjAzMDMwODA5MDcwNjAzMDMwODA5MGEwNjBiMGIwYjBjMGEiLCJuIjoiLTEsLTEsMCwxLC0xLC0xLC0xLC0xLC0xLDAsLTEsMCwwIn19',
  steps: [
    // 1
    { hint: "This room has a 0. All its cells stay white.",
      set: [[5,2],[11,2]] },
    // 2
    { hint: "This room has a 0. All its cells stay white.",
      set: [[22,2],[28,2]] },
    // 3
    { hint: "This room has a 0. All its cells stay white.",
      set: [[31,2],[32,2],[33,2]] },
    // 4
    { hint: "This room has a 0. All its cells stay white.",
      set: [[34,2]] },
    // 5
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[30,1]] },
    // 6
    { hint: "Shaded cells may not touch by a side.",
      set: [[24,2]] },
    // 7
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[35,1]] },
    // 8
    { hint: "Shaded cells may not touch by a side.",
      set: [[29,2]] },
    // 9
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[27,1]] },
    // 10
    { hint: "Shaded cells may not touch by a side.",
      set: [[21,2]] },
    // 11
    { hint: "Shaded cells may not touch by a side.",
      set: [[26,2]] },
    // 12
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[20,1]] },
    // 13
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[7,2],[8,2],[13,2],[14,2],[19,2],[25,2]] },
    // 14
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[23,1]] },
    // 15
    { hint: "Shaded cells may not touch by a side.",
      set: [[17,2]] },
    // 16
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[1,1]] },
    // 17
    { hint: "Shaded cells may not touch by a side.",
      set: [[0,2]] },
    // 18
    { hint: "Shaded cells may not touch by a side.",
      set: [[2,2]] },
    // 19
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[16,1]] },
    // 20
    { hint: "Shaded cells may not touch by a side.",
      set: [[10,2]] },
    // 21
    { hint: "Shaded cells may not touch by a side.",
      set: [[15,2]] },
    // 22
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[9,1]] },
    // 23
    { hint: "Shaded cells may not touch by a side.",
      set: [[3,2]] },
    // 24
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
