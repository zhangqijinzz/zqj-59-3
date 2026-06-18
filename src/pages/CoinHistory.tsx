import { useEffect } from "react";
import { ArrowLeft, Coins, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "@/stores/useUserStore";
import { useCoinStore } from "@/stores/useCoinStore";
import { formatDateTime } from "@/utils/storage";

export default function CoinHistory() {
  const navigate = useNavigate();
  const { coins } = useUserStore();
  const { records, hasMissingData, verifyConsistency } = useCoinStore();

  useEffect(() => {
    verifyConsistency(coins);
  }, [coins, verifyConsistency]);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const totalIncome = records
    .filter((r) => r.amount > 0)
    .reduce((sum, r) => sum + r.amount, 0);
  const totalExpense = records
    .filter((r) => r.amount < 0)
    .reduce((sum, r) => sum + Math.abs(r.amount), 0);

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8 max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={handleBack}
          className="p-2 bg-white rounded-full shadow-soft hover:bg-gray-50 btn-bounce"
        >
          <ArrowLeft size={20} className="text-gray-600" />
        </button>
        <div>
          <h1 className="font-display text-2xl text-wheat-600">金币明细</h1>
          <p className="text-sm text-gray-500">看看你的金币都去哪儿啦～</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-wheat-400 to-wheat-500 rounded-3xl p-6 text-white shadow-card mb-6 animate-fade-in-up">
        <div className="flex items-center justify-between mb-4">
          <span className="text-wheat-100 text-sm">当前余额</span>
          <Coins size={22} className="text-wheat-200" />
        </div>
        <div className="font-display text-5xl mb-5">{coins}</div>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/20 rounded-2xl p-3 backdrop-blur-sm">
            <div className="flex items-center gap-1 text-wheat-100 text-xs mb-1">
              <TrendingUp size={14} />
              累计收入
            </div>
            <div className="font-bold text-lg">+{totalIncome}</div>
          </div>
          <div className="bg-white/20 rounded-2xl p-3 backdrop-blur-sm">
            <div className="flex items-center gap-1 text-wheat-100 text-xs mb-1">
              <TrendingDown size={14} />
              累计支出
            </div>
            <div className="font-bold text-lg">-{totalExpense}</div>
          </div>
        </div>
      </div>

      {hasMissingData && (
        <div className="bg-warm-50 border-2 border-warm-200 rounded-2xl p-4 mb-6 flex items-start gap-3 animate-fade-in-up">
          <AlertTriangle size={20} className="text-warm-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-warm-700 text-sm">部分历史记录已过期</p>
            <p className="text-warm-600 text-xs mt-1">
              较早的记录可能因为存储空间清理而丢失，但当前金币余额是准确的哦～
            </p>
          </div>
        </div>
      )}

      <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
        <h3 className="font-medium text-gray-700 mb-4 flex items-center gap-2">
          <span>📋</span>
          全部记录
        </h3>

        {records.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-soft p-12 text-center">
            <div className="text-6xl mb-4">📝</div>
            <p className="text-gray-500 mb-2">还没有金币记录呢</p>
            <p className="text-gray-400 text-sm">去签到、种庄稼或者给爸爸妈妈发消息，赚取第一枚金币吧～</p>
          </div>
        ) : (
          <div className="space-y-3">
            {records.map((record, index) => {
              const isIncome = record.amount > 0;
              return (
                <div
                  key={record.id}
                  className="bg-white rounded-2xl shadow-soft p-4 flex items-center gap-4 animate-fade-in-up"
                  style={{ animationDelay: `${Math.min(index * 0.03, 0.5)}s` }}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      isIncome ? "bg-field-100" : "bg-warm-100"
                    }`}
                  >
                    {isIncome ? (
                      <TrendingUp size={20} className="text-field-500" />
                    ) : (
                      <TrendingDown size={20} className="text-warm-500" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800 truncate">
                      {record.description}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {formatDateTime(record.timestamp)}
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p
                      className={`font-bold text-lg ${
                        isIncome ? "text-field-600" : "text-warm-600"
                      }`}
                    >
                      {isIncome ? "+" : ""}
                      {record.amount}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      余额 {record.balanceAfter}
                    </p>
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
