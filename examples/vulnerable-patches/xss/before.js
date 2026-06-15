export function renderComment(comment) {
  document.querySelector('#comments').innerHTML += `<li>${comment.message}</li>`;
}
