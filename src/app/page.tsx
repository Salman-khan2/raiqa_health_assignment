import Image from "next/image";
import styles from "./page.module.css";
import CounterList from "./components/ListView";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-100 to-white p-6">
      <h1 className="text-3xl font-bold mb-6">Counter & List App</h1>
      <CounterList />
    </main>
  );
}
