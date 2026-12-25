// Main page: "My collections". Own lists of puzzles (made in the share
// popup of a game, data in Collections, site.js). Each collection opens
// to show its puzzles (each can be taken out), and can be renamed,
// downloaded as a JSON file or removed. "Import…" reads such files back.

(() => {
  const $ = (id) => document.getElementById(id);
  const ICONS = {
    rename: '<path d="M4 20h4L19 9l-4-4L4 16z"/><line x1="13" y1="7" x2="17" y2="11"/>',
    download: '<path d="M12 4v11"/><polyline points="7 10 12 15 17 10"/><path d="M4 15v5h16v-5"/>',
    remove: '<path d="M5 7h14"/><path d="M10 7V4h4v3"/><path d="M6 7l1 13h10l1-13"/>',
  };
  const status = $('collections-status');
  const opened = new Set();  // names of open collections, kept on redraw
  let removing = null;

  function iconButton(kind, title, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `coll-${kind} icon-btn`;
    b.title = title;
    b.setAttribute('aria-label', title);
    b.innerHTML = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[kind]}</svg>`;
    // Buttons sit in the summary: no open or close on a click.
    b.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); onClick(); });
    return b;
  }

  const plural = (n) => I18n.t(n === 1 ? '{n} puzzle' : '{n} puzzles', { n });

  function collection(c) {
    const box = document.createElement('details');
    box.className = 'coll';
    box.open = opened.has(c.name);
    box.addEventListener('toggle', () => {
      if (box.open) opened.add(c.name); else opened.delete(c.name);
    });
    const head = document.createElement('summary');
    const title = document.createElement('span');
    title.className = 'coll-title';
    const name = document.createElement('b');
    name.textContent = c.name;
    const info = document.createElement('span');
    info.textContent = I18n.t('{puzzles} · made {date}', { puzzles: plural(c.items.length), date: new Date(c.created).toLocaleDateString(I18n.locale) });
    title.append(name, info);
    head.append(title,
      iconButton('rename', I18n.t('Rename "{name}"', c), () => rename(c, name)),
      iconButton('download', I18n.t('Download "{name}" as a file', c), () => download(c)),
      iconButton('remove', I18n.t('Remove "{name}"', c), () => askRemove(c)));
    const list = document.createElement('ul');
    list.className = 'history-list';
    list.append(...c.items.slice().reverse().map((e) => {
      const li = window.PuzzleRow({ ...e, sid: e.id, when: e.added }, status);
      li.append(iconButton('remove', I18n.t('Remove this {game} puzzle from "{name}"', { game: e.name, name: c.name }), () => {
        Collections.removeItem(c.name, e.g, e.id);
        status.textContent = I18n.t('{game} puzzle removed from "{name}".', { game: e.name, name: c.name });
        show();
      }));
      return li;
    }));
    if (!c.items.length) {
      const none = document.createElement('p');
      none.className = 'coll-none';
      none.textContent = I18n.t('No puzzles yet. Add them in the share popup of a game.');
      list.append(none);
    }
    box.append(head, list);
    return box;
  }

  function show() {
    const list = Collections.list();
    $('collections-list').replaceChildren(...list.map(collection));
    $('collections-empty').hidden = list.length > 0;
  }

  // Rename in place: Enter or leaving the field saves, Escape keeps the name.
  function rename(c, nameEl) {
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'coll-name-input';
    input.value = c.name;
    input.maxLength = 60;
    input.setAttribute('aria-label', I18n.t('New name'));
    let done = false;
    const finish = (save) => {
      if (done) return;
      done = true;
      const err = save ? Collections.rename(c.name, input.value) : '';
      status.textContent = err;
      if (save && !err && opened.delete(c.name)) opened.add(input.value.trim());
      show();
    };
    input.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); });
    input.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') { ev.preventDefault(); finish(true); }
      if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); finish(false); }
    });
    input.addEventListener('blur', () => finish(true));
    nameEl.replaceWith(input);
    input.focus();
    input.select();
  }

  function download(c) {
    const url = URL.createObjectURL(new Blob([Collections.json(c)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${c.name.replaceAll(/[^\w-]+/g, '-').replaceAll(/^-|-$/g, '') || 'collection'}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function askRemove(c) {
    removing = c.name;
    $('coll-remove-text').textContent = I18n.t('"{name}" with {puzzles} will be removed. The puzzles stay playable.', { name: c.name, puzzles: plural(c.items.length) });
    $('modal-coll-remove').hidden = false;
  }
  $('btn-coll-remove').addEventListener('click', () => {
    Collections.remove(removing);
    opened.delete(removing);
    $('modal-coll-remove').hidden = true;
    status.textContent = I18n.t('"{name}" removed.', { name: removing });
    show();
  });
  $('btn-coll-remove-cancel').addEventListener('click', () => { $('modal-coll-remove').hidden = true; });

  // Import: one or more files from "Download".
  $('btn-collections-import').addEventListener('click', () => $('collections-file').click());
  $('collections-file').addEventListener('change', async (ev) => {
    const files = [...ev.target.files];
    const texts = await Promise.all(files.map((f) => f.text().catch(() => '')));
    const notes = texts.map((t, i) => {
      const c = Collections.import(t);
      if (!c) return I18n.t('"{name}" is not a collection file.', { name: files[i].name });
      opened.add(c.name);
      return I18n.t('"{name}" imported ({puzzles}).', { name: c.name, puzzles: plural(c.items.length) });
    });
    status.textContent = notes.join(' ');
    ev.target.value = '';
    show();
  });

  const close = () => { $('modal-collections').hidden = true; };
  $('collections-btn').addEventListener('click', () => {
    status.textContent = '';
    show();
    $('modal-collections').hidden = false;
  });
  $('btn-collections-close').addEventListener('click', close);
  for (const id of ['modal-collections', 'modal-coll-remove']) {
    $(id).addEventListener('click', (ev) => { if (ev.target === $(id)) $(id).hidden = true; });
  }
})();
