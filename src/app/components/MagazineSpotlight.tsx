import { Link } from "react-router";
import cover from "../../imports/Coverstory.png";

export function MagazineSpotlight() {
  return (
    <section className="my-10 bg-[#0c0d0e] text-white">
      <div className="grid items-center gap-8 p-6 md:grid-cols-[1.4fr_1fr] md:p-12">
        <div>
          <h2 className="font-serif text-3xl font-bold leading-tight md:text-5xl">
            The Pride Times Magazine
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-gray-300">
            Cover stories, founder interviews and business insights in one place.
          </p>
          <Link
            to="/magazine"
            className="mt-7 inline-block bg-[#ED1C24] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-red-700"
          >
            Read the magazine
          </Link>
        </div>

        <Link to="/magazine" className="mx-auto block w-full max-w-[300px]">
          <img
            src={cover}
            alt="Latest issue of The Pride Times Magazine"
            loading="lazy"
            className="aspect-[3/4] w-full object-cover shadow-2xl"
          />
        </Link>
      </div>
    </section>
  );
}