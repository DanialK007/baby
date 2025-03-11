import Image from "next/image";

function PhotoCard({ text, image, className, randomValues }) {
  return (
    <div
      style={{
        transform: `rotate(${randomValues.degree}deg) translate(${randomValues.x}px, ${randomValues.y}px)`,
      }}
      className="active:z-30"
    >
      <div
        className={`flex aspect-square hover:z-20 items-center justify-center group active:-scale-x-100 relative outline outline-neutral-100 bg-white border-4 border-b-[20px] md:border-b-[30px] lg:border-8 lg:border-b-[40px] border-white shadow-xl hover:shadow-black/10 shadow-black/5 hover:scale-105 duration-300 ${className}`}
      >
        <div className="md:text-xl -scale-x-100 italic lg:text-xl font-da ncing">
          {text}
        </div>

        <Image
          src={image}
          alt=""
          layout="fill"
          objectFit="cover"
          quality={20} // Reduce quality for optimization
          priority={false} // Optional: Defer loading for non-critical images
          className="absolute inset-0 size-full group-active:opacity-0 duration-200 bg-pink-200 pointer-events-none"
        />
      </div>
    </div>
  );
}

export default PhotoCard;
