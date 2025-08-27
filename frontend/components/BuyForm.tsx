"use client";

import { useState } from "react";
import { useWriteContract } from "wagmi";
import { parseEther } from "viem";

const PRESALE_ABI = [
  {
    inputs: [],
    name: "buy",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
];

export default function BuyForm() {
  const [ethAmount, setEthAmount] = useState("");
  const { writeContract } = useWriteContract();

  async function handleBuy() {
    if (!ethAmount) return;
    await writeContract({
      address: process.env.NEXT_PUBLIC_PRESALE_ADDRESS as `0x${string}`,
      abi: PRESALE_ABI,
      functionName: "buy",
      value: parseEther(ethAmount),
    });
  }

  return (
    <div className="mt-6 flex flex-col gap-4">
      <input
        type="number"
        step="0.01"
        value={ethAmount}
        onChange={(e) => setEthAmount(e.target.value)}
        className="p-2 rounded text-black"
        placeholder="Amount in ETH"
      />
      <button
        onClick={handleBuy}
        className="bg-green-500 px-4 py-2 rounded font-bold hover:bg-green-600"
      >
        Buy MEME
      </button>
    </div>
  );
}
