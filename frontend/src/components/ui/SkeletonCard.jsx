const SkeletonCard = () => {
  return (
    <div className="animate-pulse bg-slate-800 rounded-xl p-4 border border-slate-700">

      {/* Title */}
      <div className="h-5 bg-slate-700 rounded w-3/4 mb-4"></div>

      {/* Email */}
      <div className="h-4 bg-slate-700 rounded w-1/2 mb-6"></div>

      {/* Footer */}
      <div className="flex justify-between items-center">

        <div className="h-6 bg-slate-700 rounded w-16"></div>

        <div className="h-4 bg-slate-700 rounded w-10"></div>

      </div>

      {/* Buttons */}
      <div className="flex gap-2 mt-5">

        <div className="h-9 bg-slate-700 rounded w-20"></div>

        <div className="h-9 bg-slate-700 rounded w-20"></div>

      </div>

    </div>
  );
};

export default SkeletonCard;