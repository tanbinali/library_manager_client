import { BookOpen, Search, Users, Library } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-base-100 py-16 px-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto rounded-lg p-12 mb-16 bg-gradient-to-br from-primary/20 to-secondary/20 shadow-lg">
        <h1 className="text-6xl font-extrabold text-primary drop-shadow-md">
          Library Manager
        </h1>
        <p className="mt-6 text-lg text-base-content/70 leading-relaxed">
          A modern way to manage books, users, and lending activity — powered by
          your API.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="/books" className="btn btn-primary btn-lg shadow-md">
            Get Started
          </a>
          <a
            href="https://library-manager-api-alpha.vercel.app/swagger/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline btn-lg"
          >
            API Docs
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            Icon: BookOpen,
            title: "Books",
            desc: "Add, edit, and track books in your library collection.",
          },
          {
            Icon: Users,
            title: "Users",
            desc: "Manage members and keep track of active borrowers.",
          },
          {
            Icon: Search,
            title: "Search",
            desc: "Quickly find books, authors, or categories in seconds.",
          },
          {
            Icon: Library,
            title: "Lending",
            desc: "Track borrowing and returns with ease and accuracy.",
          },
        ].map(({ Icon, title, desc }) => (
          <div
            key={title}
            className="card bg-base-200 shadow-xl hover:scale-105 transition-transform"
          >
            <div className="card-body items-center text-center">
              <Icon className="w-12 h-12 text-primary" />
              <h2 className="card-title mt-3 text-primary">{title}</h2>
              <p className="text-sm text-base-content/70">{desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Call to Action */}
      <section className="mt-24 text-center">
        <h2 className="text-4xl font-bold text-primary">
          Start Managing Smarter Today
        </h2>
        <p className="mt-3 text-base-content/70 max-w-xl mx-auto">
          Organize your entire library in just a few clicks.
        </p>
        <a
          href="/books"
          className="btn btn-primary btn-lg mt-8 shadow-md hover:shadow-lg"
        >
          Explore Books
        </a>
      </section>
    </div>
  );
};

export default Home;
