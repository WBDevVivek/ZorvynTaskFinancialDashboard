



export interface ZorvynContextProviderPropsType {
    children: React.ReactNode;
}



export type Transaction = {
    id: number;
    date: string;
    amount: number | string;
    category: string;
    type: string;

};



export interface ZorvynContextType {
    search: string;
    setSearch: React.Dispatch<React.SetStateAction<string>>;

    editId: number | null;
    setEditId: React.Dispatch<React.SetStateAction<number | null>>;

    newRow: Transaction | null;
    setNewRow: React.Dispatch<React.SetStateAction<Transaction | null>>;

    role: string;
    setRole: React.Dispatch<React.SetStateAction<string>>;

    transactions: Transaction[];
    setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;

    darkMode: boolean;
    setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;

    sortConfig: {
        key: keyof Transaction;
        direction: "asc" | "desc";
    } | null;
    setSortConfig: React.Dispatch<React.SetStateAction<{
        key: keyof Transaction;
        direction: "asc" | "desc";
    } | null>>;

    income: number;
    expenses: number;
    balance: number;

    filtered: Transaction[];

    categoryWiseTotals: Record<string, number>;

    highestSpendCat: string;
    highestSpendAmount: number;

    handleChange: <K extends keyof Transaction>(id: number, field: K, value: Transaction[K]) => void;

    handleSave: (id: number) => void;

    handleDelete: (id: number) => void;

    handleAdd: () => void;

    sortedData: Transaction[];

    handleSort: (key: keyof Transaction) => void;

    tableRef: React.RefObject<HTMLTableSectionElement | null>;

    monthlyData: Record<string, number>;

    lineChartData: {
        month: string;
        balance: number;
    }[];

    COLORS: string[];

    pieChartData: {
        name: string;
        value: number;
    }[];

    expenseInsight: string;
    showHeader: boolean;
}



