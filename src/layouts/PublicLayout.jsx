import Header from "../components/Header";
import Footer from "../components/Footer";

const PublicLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <main className="mx-auto flex min-h-[calc(100vh-144px)] w-full max-w-5xl items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;
