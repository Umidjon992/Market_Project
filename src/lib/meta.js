// The description search engines and link previews read from the page
export const setDescription = (text) => {
  const meta = document.querySelector('meta[name="description"]');
  if (meta && text) meta.setAttribute("content", text);
};
