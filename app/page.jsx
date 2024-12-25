"use client";
import FadeIn from "@/components/FadeIn";
import Germany from "@/components/Germany";
import Header from "@/components/Header";
import Letter from "@/components/Letter";
import Music from "@/components/Music";
import Spread from "@/components/Spread";
import TextRevealByWord from "@/components/ui/text-reveal";
import ZoomIn from "@/components/ZoomIn";
import Image from "next/image";

function Card({ text, image, className }) {
  return (
    <div
      className={`flex hover:z-10 items-center justify-center size-52 lg:size-64 group active:-scale-x-100 relative bg-white border-4 border-b-[20px] md:border-b-[30px] lg:border-8 lg:border-b-[40px] border-white shadow-xl hover:shadow-black/10 shadow-black/5 hover:scale-105 duration-300 ${className}`}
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

export default function Home() {
  return (
    <>
      <Music />

      <Header />

      {/* hero */}
      <div className="py-44 relative lg:h-screen bg- [url(/snow.png)] font-dancing flex flex-col items-center justify-center">
        <Spread />
        <div className="text-5xl lg:text-7xl font-semibold">Koko & Babe</div>
        <div className="text-2xl lg:text-4xl">Kcube & GuGu</div>
        <div className="absolute top-0 left-0 bg-[url(/snow.png)] w-full h-full -z-10 -hue-rotate-30 opacity-60 saturate-150"></div>
      </div>

      <div className="h-scre en hidden flex items-center justify-center">
        <Card
          text={"9th Dec, 2024"}
          image={"/img/img8.jpeg"}
          className="rotate-3 hover:rotate-6"
        />
        <Card
          text={"14th Nov, 2024"}
          image={"/img/img2.jpeg"}
          className="-rotate-6 hover:rotate-2"
        />
        <Card
          text={"12th Dec, 2024"}
          image={"/img/img11.jpeg"}
          className="rotate-6 hover:rotate-2"
        />
        <Card
          text={"2nd Dec,2024"}
          image={"/img/img4.jpeg"}
          className="rotate-1 hover:-rotate-3"
        />
        <Card
          text={"9th Dec, 2024"}
          image={"/img/img10.jpeg"}
          className="-rotate-12 hover:rotate-6"
        />
        <Card
          text={"23rd Nov, 2024"}
          image={"/img/img3.jpeg"}
          className="rotate-3 hover:rotate-6"
        />
      </div>

      <div className="relative pb-20">
        <div className="absolute h-44 top-0 -translate-y-full left-0 w-full bg-gradient-to-t from-green-50 pointer-events-none"></div>
        <div className="grid lg:grid-cols-2 px-10 gap-10 max-w-6xl mx-auto">
          <div className="py-10">
            <FadeIn className="text-3xl lg:text-[2.5rem] uppercase pb-5 font-serif">
              The Story of us
            </FadeIn>
            <FadeIn className="pt-4">
              Kcube was a boy unlike any other. Quiet, reserved, and thoughtful,
              he was the kind of person who carried a world of emotions behind
              his eyes. And then there was Gu Gu—a girl with a presence so
              radiant that even her simplest gestures could leave an impression.
              They met at MIBA University, both pursuing IT, but in different
              intakes. Kcube was in Intake 2, and Gu Gu was in Intake 3.
            </FadeIn>
            <FadeIn className="pt-4">
              At first, their interactions were fleeting, almost insignificant.
              A casual “Hey,” or a polite “Hello.” There was no spark, no moment
              that hinted at the journey they would eventually embark on
              together. Kcube remembered wishing her a happy birthday once on
              Messenger after noticing it on Facebook. Her response was kind but
              brief, a simple acknowledgment of his thoughtfulness. Another
              time, she asked him about a Java program. But that was the extent
              of their connection—two lives brushing against each other but
              never intertwining.
            </FadeIn>
          </div>
          <ZoomIn className="flex items-center justify-end lg:pt-10">
            <Card
              text={"23rd Nov, 2024"}
              image={"/img/img3.jpeg"}
              className="rotate-3 hover:rotate-6 w-full sm:w-96 lg:w-[28rem] md:w-96 h-72 sm:h-80 border-b-[30px] md:h-72 lg:h-96"
            />
          </ZoomIn>
        </div>
        <div className="grid lg:grid-cols-2 px-10 gap-10 max-w-6xl mx-auto">
          <ZoomIn className="flex items-center justify-start lg:pt-10">
            <Card
              text={"9th Dec, 2024"}
              image={"/img/img10.jpeg"}
              className="-rotate-3 hover:-rotate-6 w-full sm:w-96 lg:w-[28rem] md:w-96 h-72 sm:h-80 border-b-[30px] md:h-72 lg:h-96"
            />
          </ZoomIn>
          <div className="py-10">
            <FadeIn className="pt-4">
              That all changed one day when fate—or perhaps something
              greater—placed them in the same team for a project. It was the
              beginning of something neither of them could have predicted.
            </FadeIn>
            <FadeIn className="pt-4">
              Kcube’s feelings began to shift during that week. They had a
              presentation to prepare, and one night, they were supposed to meet
              online to discuss it. But Gu Gu didn’t show up. Concerned, Kcube
              reached out to her. When she finally replied, her words hit him
              like a storm: she was drunk, she wasn’t okay, and she was sorry
              for missing the meeting.
            </FadeIn>
            <FadeIn className="pt-4">
              In that vulnerable moment, Gu Gu opened up to him, sharing her
              struggles, her past, and the pain she carried. Kcube listened, his
              heart breaking with every word. She wasn’t just a girl anymore;
              she was someone he wanted to protect, someone he wanted to make
              happy. That night, something inside him changed. He became
              obsessed—not in a shallow way, but in the kind of way that
              consumes your thoughts and makes you want to dedicate your life to
              someone’s happiness.
            </FadeIn>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 px-10 gap-10 max-w-6xl mx-auto">
          <div className="py-10">
            <FadeIn className="pt-4">
              From that night on, their connection deepened. They started
              talking every night, sharing stories and secrets. Gu Gu sent him
              voice memos of her singing—her voice like a melody he couldn’t get
              out of his head. She began spending more time with him, walking
              with him after class, joining him for lunches, and simply being
              there. Kcube, who once felt like a solitary figure, found himself
              unable to imagine a day without her.
            </FadeIn>
            <FadeIn className="pt-4">
              Then came the trip to Pyin Oo Lwin, her hometown. Originally
              planned for a group of eight, it ended up being just four of them:
              a couple they were friends with, and the two of them. They rode on
              two bikes—one for the couple and one for Kcube and Gu Gu.
            </FadeIn>
            <FadeIn className="pt-4">
              Kcube was the one driving, and Gu Gu sat behind him. He told her
              to hold on tight, and when she did, it felt like the world
              stopped. Her arms around him were more than just a touch—they were
              a promise, a connection that sent shivers down his spine. Along
              the way, they talked endlessly, their laughter mingling with the
              wind.
            </FadeIn>
          </div>
          <ZoomIn className="flex items-center justify-center lg:justify-end lg:pt-10">
            <Card
              text={"14th Nov, 2024"}
              image={"/img/img2.jpeg"}
              className="rotate-3 hover:rotate-6 w-full sm:w-96 lg:w-[28rem] md:w-96 h-72 sm:h-80 border-b-[30px] md:h-72 lg:h-96"
            />
          </ZoomIn>
        </div>
        <div className="px-10 max-w-6xl mx-auto">
          <FadeIn className="pt-8">
            That afternoon, after lunch, Kcube couldn’t hold back any longer. He
            proposed—not with grand declarations of love, but with a simple,
            heartfelt request to be her partner. Gu Gu didn’t give him an answer
            right away. She said she’d think about it. But later that night, she
            told him she wouldn’t deny him. In that quiet moment, they became a
            couple, and Kcube felt like the luckiest man alive.
          </FadeIn>
          <FadeIn className="pt-8">
            Their bond grew stronger with every passing day. They explored new
            places together, shared their dreams, and built a connection that
            felt unbreakable. On December 2, during a visit to the zoo, Kcube
            finally said the words he had been holding back: “I love you.”
          </FadeIn>
          <FadeIn className="pt-8">
            Gu Gu’s response was everything he had hoped for: “I love you too.”
            That day, they shared a kiss—Kcube’s very first. For him, it was
            more than just a kiss—it was the culmination of every emotion he had
            ever felt for her, a moment that felt like time itself had paused.
            Her lips, soft and sweet, were like the most exquisite candy, and in
            that instant, he realized he was completely, utterly addicted to
            her. Though it wasn’t her first, it felt like a new beginning for
            both of them—a moment that sealed their connection in a way words
            never could.
          </FadeIn>
          <FadeIn className="pt-8">
            Kcube’s love for Gu Gu wasn’t just a feeling; it was a force, a pull
            that grew stronger every day. To him, she was more than a girl—she
            was his universe, his reason for everything. And their story? It was
            just beginning.
          </FadeIn>
        </div>
      </div>

      <div className="min-h-screen pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 max-w-6xl mx-auto px-4 sm:px-20 md:px-4 justify-items-center lg:px-8">
          <ZoomIn>
            <Card
              text={"9th Dec, 2024"}
              image={"/img/img13.jpeg"}
              className="scale-90 sm:scale-100 rotate-3"
            />
          </ZoomIn>
          <ZoomIn>
            <Card
              text={"14th Nov, 2024"}
              image={"/img/img2.jpeg"}
              className="scale-90 sm:scale-100 -rotate-2"
            />
          </ZoomIn>
          <ZoomIn>
            <Card
              text={"12th Dec, 2024"}
              image={"/img/img11.jpeg"}
              className="scale-90 sm:scale-100 rotate-3"
            />
          </ZoomIn>
          <ZoomIn>
            <Card
              text={"2nd Dec,2024"}
              image={"/img/img4.jpeg"}
              className="scale-90 sm:scale-100 -rotate-3"
            />
          </ZoomIn>
          <ZoomIn>
            <Card
              text={"9th Dec, 2024"}
              image={"/img/img10.jpeg"}
              className="scale-90 sm:scale-100 -rotate-3"
            />
          </ZoomIn>
          <ZoomIn>
            <Card
              text={"23rd Nov, 2024"}
              image={"/img/img3.jpeg"}
              className="scale-90 sm:scale-100 rotate-2"
            />
          </ZoomIn>
          <ZoomIn>
            <Card
              text={"14th Nov, 2024"}
              image={"/img/img1.jpeg"}
              className="scale-90 sm:scale-100 rotate-6"
            />
          </ZoomIn>
          <ZoomIn>
            <Card
              text={"2nd Dec, 2024"}
              image={"/img/img6.jpeg"}
              className="scale-90 sm:scale-100 rotate-1"
            />
          </ZoomIn>
          <ZoomIn>
            <Card
              text={"9th Dec, 2024"}
              image={"/img/img8.jpeg"}
              className="scale-90 sm:scale-100 rotate-3"
            />
          </ZoomIn>
          <ZoomIn>
            <Card
              text={"23rd Dec, 2024"}
              image={"/img/img12.jpeg"}
              className="scale-90 sm:scale-100 -rotate-2"
            />
          </ZoomIn>
          <ZoomIn>
            <Card
              text={"4th Dec, 2024"}
              image={"/img/img7.jpeg"}
              className="scale-90 sm:scale-100 rotate-3"
            />
          </ZoomIn>
          <ZoomIn>
            <Card
              text={"9th Dec,2024"}
              image={"/img/img14.jpeg"}
              className="scale-90 sm:scale-100 -rotate-3"
            />
          </ZoomIn>
        </div>
      </div>

      <Germany />

      <Letter />

      {/* text reveal */}
      <div className="">
        <TextRevealByWord text="Just say you won't let go 🥺 🫶" className="" />
      </div>
    </>
  );
}
