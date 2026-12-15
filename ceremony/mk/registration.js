(() => {
  // Обе страницы и обе позиции используют эту настройку.
  // Для HTML-формы Геткурса скопируйте из её кода action, имя поля email
  // и публичные скрытые поля (имя: значение). Не добавляйте ключи API.
  const getCourse = {
    action: '',
    emailField: '',
    fields: {}
  };

  const info = document.querySelector('.signup-info');
  info.querySelector('a').addEventListener('click', () => info.close());

  for (const form of document.querySelectorAll('[data-registration]')) {
    const email = form.querySelector('input[type="email"]');
    if (getCourse.action.startsWith('https://') && getCourse.emailField) {
      form.action = getCourse.action;
      form.method = 'post';
      form.noValidate = false;
      email.name = getCourse.emailField;
      email.required = true;
      form.querySelector('button').removeAttribute('aria-haspopup');
      for (const [name, value] of Object.entries(getCourse.fields)) {
        const input = document.createElement('input');
        Object.assign(input, {type: 'hidden', name, value});
        form.append(input);
      }
    } else {
      // До подключения формы ничего не отправляем и не сохраняем.
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (typeof info.showModal === 'function') info.showModal();
        else window.alert(info.querySelector('h2').textContent);
      });
    }
  }
})();
