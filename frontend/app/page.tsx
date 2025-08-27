"use client";

import WalletButton from "../components/WalletButton";
import BuyForm from "../components/BuyForm";
import { motion } from "framer-motion";

export default function Page() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-950 text-white p-6">
      <motion.h1
        className="text-4xl font-bold mb-6"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        MemeToken Presale 🚀
      </motion.h1>
      <WalletButton />
      <BuyForm />
    </main>
  );
}
