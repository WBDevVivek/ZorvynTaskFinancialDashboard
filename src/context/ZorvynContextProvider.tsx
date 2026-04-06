
import { createContext, useContext, useEffect, useState, useRef } from 'react';
import type { Transaction, ZorvynContextProviderPropsType, ZorvynContextType } from '../data/typesData';
import { loadFromStorage, saveToStorage } from '../data/localStorage';
import { mockTransactions } from '../data/data';



export const ZorvynTaskAppStates = createContext<ZorvynContextType | null>(null);

export const ZorvynContextProvider: React.FC<ZorvynContextProviderPropsType> = ({ children }) => {


    const [search, setSearch] = useState("");

    const [editId, setEditId] = useState<null | number>(null);


    const [newRow, setNewRow] = useState<Transaction | null>(null);


    const [role, setRole] = useState(() =>
        loadFromStorage("role", "viewer")
    );

    const [transactions, setTransactions] = useState<Transaction[]>(() =>
        loadFromStorage("transactions", mockTransactions)
    );

    const [darkMode, setDarkMode] = useState(() =>
        loadFromStorage("darkMode", false)
    );


    // for sorting--------------

    const [sortConfig, setSortConfig] = useState<{
        key: keyof Transaction;
        direction: "asc" | "desc";
    } | null>(null);

    // for sorting close--------------


// Hide on scroll down, show on scroll up header-----------

const [showHeader, setShowHeader] = useState(true);
const [lastScrollY, setLastScrollY] = useState(0);

// Hide on scroll down, show on scroll up header close-----------


    const income = transactions
        .filter((t) => t.type === "income")
        .reduce((a, b) => a + +(b.amount), 0);

    const expenses = transactions
        .filter((t) => t.type === "expense")
        .reduce((a, b) => a + +(b.amount), 0);

    const balance = income - expenses;

    const filtered = transactions.filter((t) =>
        t.category.toLowerCase().includes(search.toLowerCase())
    );


    // 1. category-wise totals
    const categoryWiseTotals = transactions.reduce<Record<string, number>>((acc, t) => {
        if (t.type === "expense") {
            acc[t.category.toLowerCase()] = (+(acc[t.category.toLowerCase()]) || 0) + +(t.amount);
        }
        return acc;
    }, {});



    // 2. find highest category
    const [highestSpendCat, highestSpendAmount] = Object.entries(categoryWiseTotals)
        .reduce<[string, number]>((max, curr) => (curr[1] > max[1] ? curr : max), ["", 0]);


    const handleChange = <K extends keyof Transaction>(
        id: number,
        field: K,
        value: Transaction[K]
    ) => {
        setTransactions((prev) =>
            prev.map((t) =>
                t.id === id ? { ...t, [field]: value } : t
            )
        );
    };


    const handleSave = () => {
        setEditId(null);
    };

    const handleDelete = (id: number) => {
        setTransactions((prev) => prev.filter((t) => t.id !== id));
    };


    const handleAdd = () => {
        if (!newRow) return;

        const { date, category, amount } = newRow;

        if (!date || !category.trim() || !amount || Number(amount) <= 0) {
            alert("Please fill all fields correctly");
            return;
        }

        setTransactions((prev) => [
            ...prev,
            {
                ...newRow,
                amount: Number(newRow.amount),
            },
        ]);

        setNewRow(null);
    };


    // for sorting--------------

    const sortedData = [...filtered].sort((a, b) => {
        if (!sortConfig) return 0;

        const { key, direction } = sortConfig;

        let valueA = a[key];
        let valueB = b[key];

        // Special handling
        if (key === "date") {
            valueA = new Date(valueA).getTime();
            valueB = new Date(valueB).getTime();
        }

        if (key === "amount") {
            valueA = Number(valueA);
            valueB = Number(valueB);
        }

        if (valueA < valueB) return direction === "asc" ? -1 : 1;
        if (valueA > valueB) return direction === "asc" ? 1 : -1;

        return 0;
    });


    const handleSort = (key: keyof Transaction) => {
        let direction: "asc" | "desc" = "asc";

        if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
            direction = "desc";
        }

        setSortConfig({ key, direction });
    };




    // when click on part other than sorting reset icon
    const tableRef = useRef<HTMLTableSectionElement | null>(null);


    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (tableRef.current && !tableRef.current.contains(event.target as Node)) {
                setSortConfig(null); // 🔥 reset sort
            }
        };

        document.addEventListener("click", handleClickOutside);

        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, []);


    // for sorting close--------------



    // for charts---

    const monthlyData = transactions.reduce<Record<string, number>>((acc, t) => {
        const month = t.date.slice(0, 7); // "2026-03"

        if (!acc[month]) acc[month] = 0;

        acc[month] += t.type === "income" ? +t.amount : -t.amount;

        return acc;
    }, {});



    const lineChartData = Object.entries(monthlyData)
        .map(([month, value]) => ({ month, balance: value }))
        .sort((a, b) => a.month.localeCompare(b.month));


    const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#17a92a"];

    const pieChartData = Object.entries(categoryWiseTotals).map(([name, value]) => ({
        name,
        value,
    }));

    // for charts close---



    // Expenses increased or decreased....


    const getMonth = (date: string) => date.slice(0, 7); // "2026-03"

    const now = new Date();

    const currentMonth = now.toISOString().slice(0, 7);

    const prevDate = new Date(now.getFullYear(), now.getMonth(), 1);
    const previousMonth = prevDate.toISOString().slice(0, 7);

    const currentMonthExpense = transactions
        .filter(
            (t) => t.type === "expense" && getMonth(t.date) === currentMonth
        )
        .reduce((sum, t) => sum + +(t.amount), 0);


    const previousMonthExpense = transactions
        .filter(
            (t) => t.type === "expense" && getMonth(t.date) === previousMonth
        )
        .reduce((sum, t) => sum + +(t.amount), 0);


    let expenseInsight = "";

    if (currentMonthExpense > previousMonthExpense) {
        expenseInsight = "Expenses increased compared to last month";
    } else if (currentMonthExpense < previousMonthExpense) {
        expenseInsight = "Expenses decreased compared to last month";
    } else {
        expenseInsight = "Expenses remained the same as last month";
    }


    // Expenses increased or decreased close....



    // localStorage code--------

    useEffect(() => {
        saveToStorage("role", role);
    }, [role]);

    useEffect(() => {
        saveToStorage("transactions", transactions);
    }, [transactions]);

    useEffect(() => {
        saveToStorage("darkMode", darkMode);
    }, [darkMode]);

    // localStorage code close--------





// Hide on scroll down, show on scroll up header-----------

useEffect(() => {
  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY) {
      // 👇 scroll down → hide
      setShowHeader(false);
    } else {
      // 👆 scroll up → show
      setShowHeader(true);
    }

    setLastScrollY(currentScrollY);
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, [lastScrollY]);


// Hide on scroll down, show on scroll up header close-----------




    return (
        <ZorvynTaskAppStates.Provider
            value={{
                search,
                setSearch,
                editId,
                setEditId,
                newRow,
                setNewRow,
                role,
                setRole,
                transactions,
                setTransactions,
                darkMode,
                setDarkMode,
                sortConfig,
                setSortConfig,
                income,
                expenses,
                balance,
                filtered,
                categoryWiseTotals,
                highestSpendCat,
                highestSpendAmount,
                handleChange,
                handleSave,
                handleDelete,
                handleAdd,
                sortedData,
                handleSort,
                tableRef,
                monthlyData,
                lineChartData,
                COLORS,
                pieChartData,
                expenseInsight,
                showHeader

            }}
        >
            {children}
        </ZorvynTaskAppStates.Provider>
    )

}

export const ZorvynAllState = () => {
    return useContext(ZorvynTaskAppStates)
};