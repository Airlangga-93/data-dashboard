const Currency = ({ value }) => {
  const formatted = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);

  return (
    // font-mono dihapus, namun tabular-nums tetap menjaga angka sejajar rapi
    <span className="font-semibold text-slate-900 tabular-nums tracking-normal">
      {formatted}
    </span>
  );
};

export default Currency;