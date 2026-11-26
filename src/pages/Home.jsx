import { useNavigate } from "react-router-dom"
import TopRatedBooks from "./TopRatedBooks"

function Home() {
  const navigate = useNavigate()

  return (
    <>
      <section
        className="w-full min-h-[calc(100vh-80px)] flex items-center bg-cover bg-center bg-no-repeat px-6 md:px-16"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.55),rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1600')",
        }}
      >
        <div className="max-w-2xl text-white">

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            Discover Your Next Favorite Book
          </h1>

          <p className="text-base md:text-lg mt-6 text-gray-200">
            Explore thousands of amazing books.
            Find your perfect story and start reading today!
          </p>

          <button
            onClick={() => navigate("/products")}
            className="mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold"
          >
            Shop Now
          </button>

        </div>
      </section>

      <TopRatedBooks />
    </>
  );
}

export default Home