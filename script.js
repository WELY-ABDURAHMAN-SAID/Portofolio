const items = document.querySelectorAll('.item');

items.forEach((item) => {
  item.addEventListener('click', () => {
    const link = item.getAttribute("data-link");

    if (link) {
      window.location.href = link;
    }
  });
});