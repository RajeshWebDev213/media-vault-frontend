import {
  ArrowDownCircle,
  Calendar,
} from "lucide-react";
import { useState, useEffect } from "react";
import api from "../services/api";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const token =
          localStorage.getItem("token");

        const { data } = await api.get(
          "/purchase/transactions",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setTransactions(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchTransactions();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold">
            Transaction History
          </h1>

          <p className="text-zinc-400 mt-2">
            Track all wallet activities and purchases
          </p>
        </div>

        {/* Empty State */}
        {transactions.length === 0 ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center">
            <h2 className="text-xl font-semibold">
              No Transactions Found
            </h2>

            <p className="text-zinc-400 mt-2">
              Your transaction history will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">

            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 hover:border-violet-500 transition"
              >
                <div className="flex justify-between items-center">

                  <div className="flex items-center gap-4">

                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        transaction.type === "DEBIT"
                          ? "bg-red-500/10"
                          : "bg-green-500/10"
                      }`}
                    >
                      <ArrowDownCircle
                        className={
                          transaction.type === "DEBIT"
                            ? "text-red-400"
                            : "text-green-400"
                        }
                        size={24}
                      />
                    </div>

                    <div>
                      <h2 className="font-semibold text-lg">
                        {transaction.description}
                      </h2>

                      <div className="flex items-center gap-2 text-zinc-400 text-sm mt-1">
                        <Calendar size={14} />

                        {new Date(
                          transaction.created_at
                        ).toLocaleDateString()}
                      </div>
                    </div>

                  </div>

                  <div className="text-right">
                    <h3
                      className={`font-bold text-xl ${
                        transaction.type === "DEBIT"
                          ? "text-red-400"
                          : "text-green-400"
                      }`}
                    >
                      {transaction.type === "DEBIT"
                        ? "-"
                        : "+"}
                      {transaction.amoount} Coins
                    </h3>

                    <p className="text-zinc-500 text-sm">
                      {transaction.type}
                    </p>
                  </div>

                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}