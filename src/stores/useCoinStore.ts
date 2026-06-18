import { create } from "zustand";
import { getStorage, setStorage, generateId } from "@/utils/storage";

export interface CoinRecord {
  id: string;
  amount: number;
  description: string;
  balanceAfter: number;
  timestamp: number;
}

interface CoinState {
  records: CoinRecord[];
  hasMissingData: boolean;
  addRecord: (amount: number, description: string, currentBalance: number) => void;
  verifyConsistency: (currentCoins: number) => void;
  reset: () => void;
}

const STORAGE_KEY = "coin_records";

function loadRecords(): CoinRecord[] {
  return getStorage<CoinRecord[]>(STORAGE_KEY, []);
}

function saveRecords(records: CoinRecord[]) {
  setStorage(STORAGE_KEY, records);
}

export const useCoinStore = create<CoinState>((set, get) => {
  const records = loadRecords();

  return {
    records,
    hasMissingData: false,

    addRecord: (amount, description, currentBalance) => {
      const newRecord: CoinRecord = {
        id: generateId(),
        amount,
        description,
        balanceAfter: currentBalance,
        timestamp: Date.now(),
      };
      const newRecords = [newRecord, ...get().records];
      set({ records: newRecords });
      saveRecords(newRecords);
    },

    verifyConsistency: (currentCoins) => {
      const { records } = get();

      if (records.length === 0) {
        if (currentCoins !== 100) {
          set({ hasMissingData: true });
        }
        return;
      }

      const lastRecord = records[0];
      if (lastRecord.balanceAfter !== currentCoins) {
        set({ hasMissingData: true });
        return;
      }

      set({ hasMissingData: false });
    },

    reset: () => {
      set({ records: [], hasMissingData: false });
      saveRecords([]);
    },
  };
});
