"use client";

import MasonryComponent, {
  MasonryOptions,
} from "@sy17/react-masonry-component";

const cards = [
  { id: 1, title: "Mountain Adventure", color: "bg-rose-400", height: "h-64" },
  { id: 2, title: "Ocean Waves", color: "bg-sky-400", height: "h-80" },
  { id: 3, title: "Forest Trail", color: "bg-emerald-400", height: "h-48" },
  { id: 4, title: "City Lights", color: "bg-violet-400", height: "h-72" },
  { id: 5, title: "Desert Sunset", color: "bg-amber-400", height: "h-56" },
  { id: 6, title: "Northern Lights", color: "bg-teal-400", height: "h-96" },
  { id: 7, title: "Autumn Leaves", color: "bg-orange-400", height: "h-52" },
  { id: 8, title: "Snowy Peaks", color: "bg-slate-400", height: "h-80" },
  { id: 9, title: "Tropical Beach", color: "bg-cyan-400", height: "h-64" },
  { id: 10, title: "Wildflowers", color: "bg-pink-400", height: "h-44" },
  { id: 11, title: "Starry Night", color: "bg-indigo-400", height: "h-72" },
  { id: 12, title: "Rainy Day", color: "bg-blue-400", height: "h-56" },
  { id: 13, title: "Canyon Views", color: "bg-red-400", height: "h-88" },
  { id: 14, title: "Lake Reflection", color: "bg-emerald-500", height: "h-60" },
  { id: 15, title: "Misty Morning", color: "bg-gray-400", height: "h-48" },
  { id: 16, title: "Golden Hour", color: "bg-yellow-400", height: "h-76" },
  { id: 17, title: "Winter Wonderland", color: "bg-sky-300", height: "h-64" },
  { id: 18, title: "Spring Bloom", color: "bg-lime-400", height: "h-52" },
];

const masonryOptions: MasonryOptions = {
  transitionDuration: 300,
  gutter: 16,
  percentPosition: true,
  fitWidth: true,
  // resize: true,
  // itemSelector: ".masonry-item",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-900 py-8 px-4">
      <h1 className="text-3xl font-bold text-center mb-8 text-zinc-800 dark:text-zinc-100">
        Pinterest-Style Gallery
      </h1>
      <div className="max-w-7xl">
        <MasonryComponent
          className="flex mx-auto"
          options={masonryOptions}
          disableImagesLoaded={false}
          updateOnEachImageLoad={false}
        >
          {cards.map((card) => (
            <div
              key={card.id}
              className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6 p-2"
            >
              <div
                className={`${card.color} ${card.height} rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer overflow-hidden`}
              >
                <div className="p-4 h-full flex flex-col justify-end">
                  <div className="bg-white/90 dark:bg-black/70 backdrop-blur-sm rounded-xl p-3">
                    <h3 className="font-semibold text-zinc-800 dark:text-zinc-100 text-sm">
                      {card.title}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </MasonryComponent>
      </div>
    </div>
  );
}
