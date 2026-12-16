// Публичная HTML-форма виджета Геткурса 1702720. Обе позиции ведут в одну группу.
// Отправка и переход на страницу благодарности осуществляются самим Геткурсом.
(() => {
  const forms = document.querySelectorAll('form[data-registration]');
  const reset = () => {
    for (const form of forms) {
      form.removeAttribute('aria-busy');
      form.querySelector('button').disabled = false;
    }
  };

  for (const form of forms) {
    form.addEventListener('formdata', ({formData}) => {
      // Не передаём чужие параметры запроса, фрагменты ссылок и адреса почты в метках.
      formData.set('__gc__internal__form__helper', location.origin + location.pathname);
      formData.set('__gc__internal__form__helper_ref', document.referrer ? new URL(document.referrer).origin : '');
    });
    form.addEventListener('submit', event => {
      if (form.hasAttribute('aria-busy')) {
        event.preventDefault();
        return;
      }
      form.setAttribute('aria-busy', 'true');
      for (const target of forms) target.querySelector('button').disabled = true;
      window.setTimeout(reset, 6000);
    });
  }
  window.addEventListener('pageshow', reset);
})();
