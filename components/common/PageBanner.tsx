type PageBannerProps = {
  title: string;
  subtitle?: string;
};

export default function PageBanner({
  title,
  subtitle,
}: PageBannerProps) {
  return (
    <section className="relative bg-gradient-to-r from-blue-950 via-indigo-900 to-blue-950 text-white py-24 overflow-hidden">

      <div className="absolute inset-0 bg-black/20" />

      <div className="relative max-w-7xl mx-auto px-6 text-center">

        <h1 className="text-5xl md:text-6xl font-extrabold">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-6 text-xl text-blue-100 max-w-3xl mx-auto">
            {subtitle}
          </p>
        )}

      </div>

    </section>
  );
}