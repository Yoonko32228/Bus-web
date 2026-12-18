"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const API = "http://localhost:4000";

export default function Home() {
  const [busesList, setBusesList] = useState([]);

  const getBusList = async () => {
    try {
      const response = await fetch(`${API}/buses`);
      const busesData = await response.json();
      setBusesList(busesData);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getBusList();
  }, []);

  return (
    <main className="min-h-screen bg-[#f5f5f4] px-7 py-8">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-[#1c1917]">
          🚌 Автобусны тасалбар
        </h1>

        <p className="text-xl text-gray-500 mt-4">
          Улаанбаатараас явах автобусаа сонгоорой
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {busesList.map((bus) => {
          return (
            <Link
              href={`${bus.id}`}
              key={bus.id}
              className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 flex items-center gap-6 hover:shadow-md transition"
            >
              <div className="bg-[#1c1917] min-w-[116px] h-[116px] rounded-2xl flex items-center justify-center">
                <h1 className="text-5xl">{bus.emoji}</h1>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-gray-500 text-xl">Улаанбаатар →</p>

                <h2 className="text-2xl md:text-3xl font-bold text-[#1c1917]">
                  {bus.city}
                </h2>

                <p className="text-gray-500 text-xl">
                  {bus.time} · {bus.price}₮
                </p>

                {bus.seats === 0 ? (
                  <p className="text-red-600 font-bold text-lg">
                    Суудал дууссан
                  </p>
                ) : (
                  <p className="text-green-700 font-bold text-lg">
                    Үлдсэн суудал: {bus.seats}
                  </p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
