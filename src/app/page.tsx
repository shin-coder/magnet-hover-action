import Header from '@/components/header';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <>
      <div className="px-5 py-5 md:px-20">
        <Header />
        <main>
          <section className="bg-[#111] w-full h-screen grid place-content-center">
            <p className="text-white">section-1</p>
          </section>
          <section className="bg-[#fff] w-full h-screen grid place-content-center">
            <p className="text-[#111]">section-2</p>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
