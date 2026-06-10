import Image from "next/image";

function PhotoCard({ text, image, className, randomValues, square = true }) {
  return (
    <div
      style={{
        transform: `rotate(${randomValues.degree}deg) translate(${randomValues.x}px, ${randomValues.y}px)`,
      }}
      className="hover:z-40 relative"
    >
      <div
        onLoad={(e) => {
          const img = e.target.querySelector("img");
          if (img && img.naturalWidth > img.naturalHeight) {
            e.target.classList.add("scale-[1.4]", "z-10");
          }
        }}
        className={`hover:z-20 group active:-scale-x-100 relative outline outline-neutral-100 bg-white border-4 border-b-[20px] md:border-b-[30px] lg:border-8 lg:border-b-[40px] border-white shadow-xl hover:shadow-black/10 shadow-black/5 hover:scale-105 duration-300 ${className}`}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-active:opacity-100 duration-300 -scale-x-100 italic font-da ncing">
          {text}
        </div>

        {square ? (
          <div className="relative aspect-square">
            <Image
              src={image}
              alt=""
              layout="fill"
              objectFit="cover"
              quality={60} // Reduce quality for optimization
              priority={false} // Optional: Defer loading for non-critical images
              className="absolute inset-0 size-full group-active:opacity-0 duration-200 bg-pink-200 pointer-events-none"
            />
          </div>
        ) : (
          <img
            src={image}
            alt=""
            quality={50}
            className="group-active:opacity-0 block duration-200 bg-pink-200 pointer-events-none min-h-10 object-cover"
          />
        )}
      </div>
    </div>
  );
}

export default PhotoCard;
