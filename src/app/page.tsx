import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import AdFlow from "@/components/AdFlow";

export default function Home() {
  return (
    <>
      <Header />
      <SearchBar />

      <main className="mx-auto min-h-[calc(100vh-105px)] max-w-[1008px] bg-white pb-16">
        <AdFlow />
      </main>
    </>
  );
}
