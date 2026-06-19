const Header = ({ title, subtitle }) => {
  return (
    <div className="bg-white px-8 py-8 border-b border-slate-100 flex items-center justify-between">
      <div className="flex items-center gap-6">
        {/* Garis Aksen Vertikal yang memberikan kesan 'Premium' */}
        <div className="w-1 h-12 bg-blue-600 rounded-full"></div>
        
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="text-slate-500 text-sm mt-1.5 font-medium tracking-wide">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Header;