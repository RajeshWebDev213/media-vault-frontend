import {
  ArrowDownCircle,
  ArrowUpCircle,
  Calendar,
  Receipt,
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
          "/api/purchase/transactions",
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
    <div className="min-h-screen bg-[#F7F4EE] text-[#171717] p-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-8 pb-6 border-b border-[#D9D5CC]">
          <h1 className="text-2xl font-semibold text-[#171717]">
            Transaction History
          </h1>

          <p className="text-[#6B6862] mt-1.5 text-sm">
            Track all wallet activities and purchases
          </p>
        </div>

        {/* Empty State */}
        {transactions.length === 0 ? (
          <div className="border border-[#D9D5CC] rounded-[4px] bg-white p-10 text-center">
            <Receipt
              size={28}
              strokeWidth={1.5}
              className="mx-auto text-[#96928A] mb-3"
            />
            <h2 className="text-base font-medium text-[#171717]">
              No transactions found
            </h2>

            <p className="text-[#6B6862] mt-1.5 text-sm">
              Your transaction history will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">

            {transactions.map((transaction) => {
              const isDebit = transaction.type === "DEBIT";

              return (
                <div
                  key={transaction.id}
                  className="bg-white border border-[#D9D5CC] rounded-[4px] p-5 hover:border-[#BDB8AE] transition-colors"
                >
                  <div className="flex justify-between items-center gap-4">

                    <div className="flex items-center gap-4 min-w-0">

                      <div
                        className={`w-10 h-10 shrink-0 rounded-[4px] flex items-center justify-center border ${
                          isDebit
                            ? "border-[#B42318]/20 bg-[#B42318]/5"
                            : "border-[#276749]/20 bg-[#276749]/5"
                        }`}
                      >
                        {isDebit ? (
                          <ArrowDownCircle
                            className="text-[#B42318]"
                            size={18}
                            strokeWidth={1.75}
                          />
                        ) : (
                          <ArrowUpCircle
                            className="text-[#276749]"
                            size={18}
                            strokeWidth={1.75}
                          />
                        )}
                      </div>

                      <div className="min-w-0">
                        <h2 className="font-medium text-sm text-[#171717] truncate">
                          {transaction.description}
                        </h2>

                        <div className="flex items-center gap-1.5 text-[#96928A] text-xs mt-1">
                          <Calendar size={13} strokeWidth={1.75} />

                          {new Date(
                            transaction.created_at
                          ).toLocaleDateString()}
                        </div>
                      </div>

                    </div>

                    <div className="text-right shrink-0">
                      <h3
                        className={`font-medium text-base ${
                          isDebit ? "text-[#B42318]" : "text-[#276749]"
                        }`}
                      >
                        {isDebit ? "-" : "+"}
                        {transaction.amoount} Coins
                      </h3>

                      <p className="text-[#96928A] text-xs mt-0.5">
                        {transaction.type}
                      </p>
                    </div>

                  </div>
                </div>
              );
            })}

          </div>
        )}
      </div>
    </div>
  );
}