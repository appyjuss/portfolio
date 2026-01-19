'use client';

export default function Hero({
  title,
  subtitle,
  backgroundImage,
  overlay = true,
  overlayOpacity = 0.5,
  blur = true,
}) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const imageUrl = backgroundImage.startsWith('http')
    ? backgroundImage
    : `${basePath}${backgroundImage}`;

  return (
    <div
      className="relative bg-cover bg-center h-screen flex flex-col justify-center items-center text-center px-6"
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      {overlay && (
        <div
          className="absolute inset-0 bg-black"
          style={{ opacity: overlayOpacity }}
        ></div>
      )}
      {blur && (
        <div className="absolute inset-0" style={{ backdropFilter: 'blur(5px)' }}></div>
      )}
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">{title}</h1>
        {subtitle && <p className="text-lg text-secondaryText text-center">{subtitle}</p>}
      </div>
    </div>
  );
}
