// Where to go after logging in: the page named in "?next=", but only when
// it is an address of this site ("/checkout"), never another website
export const getNextPage = (params) => {
  const next = params.get("next") || "";
  return next.startsWith("/") && !next.startsWith("//") ? next : "/";
};

// "/register" -> "/register?next=/checkout" when a next page is set
export const withNext = (path, next) =>
  next === "/" ? path : `${path}?next=${encodeURIComponent(next)}`;
