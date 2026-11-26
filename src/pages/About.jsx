import { useNavigate } from "react-router-dom"

function About() {
  const navigate = useNavigate()

  return (
    <section className="min-h-[calc(100vh-140px)] w-full bg-white flex items-center py-10 px-6 md:px-16">

      <div className="max-w-6xl w-full mx-auto flex flex-col md:flex-row items-center gap-10">

        <div className="w-full md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600"
            alt="Book Store"
            className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-lg"
          />
        </div>

        <div className="w-full md:w-1/2">

          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-5">
            About Our Bookstore
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-8">
            We believe every book has a story to tell.
            Discover amazing books and explore a world
            of knowledge, imagination and inspiration.
          </p>

          <button
            onClick={() => navigate("/products")}
            className="mt-6 bg-green-700 text-white px-7 py-3 rounded-lg hover:bg-green-800"
          >
            Explore Books
          </button>

        </div>

      </div>
    </section>
  )
}

export default About