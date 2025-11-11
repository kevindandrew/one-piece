import React from "react";
import { useFetch } from "../Hooks/useFetch";
import Load from "../components/Load";
export default function Boats() {
  const { data, loading, error } = useFetch(
    "https://api.api-onepiece.com/v2/boats/en"
  );
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 p-4">
        {[...Array(20)].map((_, i) => (
          <Load key={i} />
        ))}
      </div>
    );
  }
  if (error) {
    return <p>error:{error}</p>;
  }
  console.log(data);
  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 p-4">
        {data.map(({ id, name, character_captain }) => (
          <a
            key={id}
            href="#"
            className="flex flex-col items-center bg-white border border-gray-200 rounded-lg shadow-sm md:flex-row md:max-w-xl hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
          >
            <img
              className="object-cover w-full rounded-t-lg h-96 md:h-auto md:w-48 md:rounded-none md:rounded-s-lg"
              src={character_captain?.fruit?.filename}
              alt=""
            />
            <div className="flex flex-col justify-between p-4 leading-normal">
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                {name}
              </h5>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                {character_captain?.name}
              </p>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
