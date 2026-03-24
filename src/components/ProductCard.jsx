const ProductCard = ({ product }) => {
  const { title, price, description, category, image, rating } = product;

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-4 flex h-48 items-center justify-center rounded-xl bg-slate-100 p-4">
        <img
          src={image}
          alt={title}
          className="h-full max-h-40 w-auto object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          {category}
        </span>
        <span className="text-sm font-semibold text-slate-500">$ {price}</span>
      </div>

      <h3 className="line-clamp-2 text-base font-bold text-slate-900">{title}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{description}</p>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <p className="text-sm text-amber-600">⭐ {rating?.rate ?? "N/A"}</p>
        <p className="text-sm text-slate-500">{rating?.count ?? 0} reviews</p>
      </div>
    </article>
  );
};

export default ProductCard;
