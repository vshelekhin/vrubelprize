(() => {
  // Одна программа для обоих вариантов подписной. Время московское.
  const classes = [
    {
      time: '13:00', artist: 'Андрей Самолинов', title: 'Вечерний город', image: 'samolinov',
      text: 'Нарисуем набережную в лучах заходящего солнца. Лёгкими мазками наметим дальние дома и добавим силуэты прохожих и уличных фонарей.'
    },
    {
      time: '14:00', artist: 'Игорь Хайков', title: 'Зимнее утро', image: 'haykov',
      text: 'Напишем ручей среди заснеженных берегов. Передадим утреннюю дымку и покажем, как тёплый солнечный свет меняет оттенки снега.'
    },
    {
      time: '15:00', artist: 'Елена Власова', title: 'Ёлочные шары у окна', image: 'vlasova',
      text: 'Напишем яркие ёлочные игрушки на фоне морозного окна. С помощью бликов и цветных отражений передадим объём и блеск стеклянных шаров.'
    },
    {
      time: '16:15', artist: 'Валерия Ренне', title: 'Скетч со свечой', image: 'renne',
      text: 'Нарисуем свечу в стеклянной банке. Покажем, как передать свечение пламени на тёмно-синем фоне, добавим блики на стекле и хлопья снега.'
    },
    {
      time: '17:30', artist: 'Елена Вавилина', title: 'Новогодняя овечка', image: 'vavilina',
      text: 'Создадим новогоднюю открытку с кудрявой овечкой в красном шарфе. Нарисуем пушистую шёрстку, украсим ёлку и зажжём маленький фонарик.'
    }
  ];
  const list = document.querySelector('.classes');
  const dialog = document.querySelector('.viewer');
  const painting = dialog.querySelector('.art img');
  const title = dialog.querySelector('h2');
  const artist = dialog.querySelector('.artist');
  const description = dialog.querySelector('.description');
  const page = dialog.querySelector('.pager span');
  let active = 0;

  function artwork(item, full = false) {
    return '../assets/' + item.image + (full ? '-full' : '') + '.webp?v=1216';
  }

  function presenter(item, withTime = false) {
    const time = withTime ? `<time datetime="2026-12-20T${item.time}:00+03:00">${item.time} мск</time>` : '';
    return `<span class="person"><span class="portrait portrait-${item.image}"><img alt="" src="../assets/artists/${item.image}.webp"></span><span class="person-name">${item.artist}${time}</span></span>`;
  }

  function show(index) {
    active = (index + classes.length) % classes.length;
    const item = classes[active];
    title.textContent = item.title;
    artist.innerHTML = presenter(item, true);
    description.textContent = item.text;
    page.textContent = (active + 1) + ' из ' + classes.length;
    painting.alt = '«' + item.title + '», ' + item.artist;
    painting.src = artwork(item);
    const fullSize = new Image();
    fullSize.onload = () => {
      if (classes[active] === item) painting.src = fullSize.src;
    };
    fullSize.src = artwork(item, true);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  for (const [index, item] of classes.entries()) {
    const li = document.createElement('li');
    const card = document.createElement('a');
    card.className = 'lesson ' + item.image;
    card.href = artwork(item, true);
    card.setAttribute('aria-haspopup', 'dialog');
    card.innerHTML = `
      <picture class="picture">
        <source media="(max-width: 700px) and (min-resolution: 1.3dppx), (max-width: 940px) and (pointer: coarse) and (min-resolution: 1.3dppx)" srcset="${artwork(item, true)}">
        <img alt="" src="${artwork(item)}" loading="lazy">
      </picture>
      <time datetime="2026-12-20T${item.time}:00+03:00">${item.time}</time>
      <h3>${item.title.replace(' ', ' <br>')}</h3>
      <span class="byline">${presenter(item)}</span>`;
    card.addEventListener('click', event => {
      if (!dialog.showModal || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      show(index);
    });
    li.append(card);
    list.append(li);
  }

  for (const button of dialog.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => show(active + Number(button.dataset.step)));
  }
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(active - 1);
    if (event.key === 'ArrowRight') show(active + 1);
  });

  for (const modal of document.querySelectorAll('dialog')) {
    modal.querySelector('.dismiss').addEventListener('click', () => modal.close());
    modal.addEventListener('click', event => {
      if (event.target !== modal) return;
      const rect = modal.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
    });
  }
})();
