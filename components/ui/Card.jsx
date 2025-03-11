import Image from "next/image";

function Card({ text, image, className }) {
    return (
      <div
        className={`flex hover:z-20 items-center justify-center size-52 lg:size-64 group active:-scale-x-100 relative bg-white border-4 border-b-[20px] md:border-b-[30px] lg:border-8 lg:border-b-[40px] border-white shadow-xl hover:shadow-black/10 shadow-black/5 hover:scale-105 duration-300 ${className}`}
      >
        <div className="md:text-xl -scale-x-100 italic lg:text-2xl font-dancing">
          {text}
        </div>
  
        <Image
          src={image}
          alt=""
          layout="fill"
          objectFit="cover"
          // quality={10} // Reduce quality for optimization
          className="absolute inset-0 size-full group-active:opacity-0 duration-200 bg-green-900 pointer-events-none"
        />
      </div>
    );
  }

export default Card