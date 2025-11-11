import React from "react";
import { useFetch } from "../Hooks/useFetch";
import Load from "../components/Load";
export default function Crews() {
  const { data, loading, error } = useFetch(
    "https://api.api-onepiece.com/v2/crews/en"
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
  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 p-4">
        {data.map((banda) => (
          <a
            href="#"
            class="block max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
          >
            <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              {banda.name}
            </h5>
            <p class="font-normal text-gray-700 dark:text-gray-400">
              {banda.total_prime}
            </p>
          </a>
        ))}
      </div>
    </>
  );
}
