export function renderComment(comment) {
  const item = document.createElement('li');
  item.textContent = comment.message;
  document.querySelector('#comments').append(item);
}
