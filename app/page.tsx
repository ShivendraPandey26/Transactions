// import Image from "next/image";

import TransactionsPage from "@/pages/TransactionsPage";

export default function Home() {
  return (
    <div className="bg-white">
      <h1 className="text-3xl font-bold bg-white text-black text-center m-5">
        MINI SAAS TRANSACTION MANAGER
      </h1>
      <TransactionsPage />
    </div>
  );
}
