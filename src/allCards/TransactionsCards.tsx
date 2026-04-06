
import ButtonComp from "../components/ButtonComp";
import CardComp from "../components/CardComp";
import IconComp from "../components/IconComp";
import { useZorvynContextState } from "../context/useZorvynContextState";
import { addIcon, bothArrowIcon, cancleIcon, deleteIcon, downArrowIcon, editIcon, saveIcon, upArrowIcon } from "../data/icon";

const TransactionsCards = () => {

    const {
        search,
        setSearch,
        editId,
        setEditId,
        newRow,
        setNewRow,
        role,
        sortConfig,
        handleChange,
        handleSave,
        handleDelete,
        handleAdd,
        sortedData,
        handleSort,
        tableRef,
        transactions
    } = useZorvynContextState();


    const getArrow = (key: string) => {

        if (!sortConfig || sortConfig.key !== key) return <IconComp className='text-base text-[var(--color-sortIcon)]' >{bothArrowIcon}</IconComp>;

        return sortConfig.direction === "asc" ?
            <IconComp className='text-base text-[var(--color-sortIcon)]' >{upArrowIcon}</IconComp>
            :
            <IconComp className='text-base text-[var(--color-sortIcon)]' >{downArrowIcon}</IconComp>;
    };




    const exportToJSON = () => {
        const dataStr = JSON.stringify(transactions, null, 2); 
        const blob = new Blob([dataStr], { type: "application/json" });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "transactions.json";
        link.click();

        URL.revokeObjectURL(url);
    };


    const exportToCSV = () => {

        if (!transactions.length) return;

        const headers = ["id", "date", "category", "amount", "type"];

        const rows = transactions.map((t) =>
            [t.id, t.date, t.category, t.amount, t.type].join(",")
        );

        // console.log(rows)
        
        const csvContent = [headers.join(","), ...rows].join("\n");
        
        // console.log(csvContent)

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "transactions.csv";
        link.click();

        URL.revokeObjectURL(url);
    };



    return (
        <section className='grid grid-cols-1  '>
            <CardComp className='cordCompPadding py-7'>

                <div className='flex flex-col'>

                    <div className="flex flex-col md:flex-row gap-3 justify-between mb-4">

                        <h2 className="text-xl flex-none font-bold">Transactions</h2>

                        <input
                            className='grow h-10 border-2 border-[var(----color-editInputBorder)] rounded-md p-2 placeholder:text-[var(--color-inputPlaceHolder)]  focus:border-[var(--color-inputPlaceHolder)] focus:outline-none '
                            placeholder="Search category..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>


                    {/* ============================================================================ */}


                    {sortedData.length === 0 ? (
                        <span className='text-red-600 text-2xl font-bold'>No transactions found</span>
                    ) : (

                        <div className='w-full overflow-x-auto '>

                            <table className="min-w-[500px] w-full text-left">

                                {/* ============================================================================ */}

                                <thead ref={tableRef} >

                                    <tr className=' h-8 '>

                                        <th
                                            className=""

                                        >
                                            <span className="tableHeadTextClass ">
                                                Date
                                                <span className="cursor-pointer" onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleSort("date");
                                                }
                                                }>
                                                    {getArrow("date")}
                                                </span>
                                            </span>
                                        </th>

                                        <th
                                            className=""
                                        >
                                            <span className="tableHeadTextClass ">
                                                Category
                                                <span className="cursor-pointer" onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleSort("category");
                                                }
                                                }>
                                                    {getArrow("category")}
                                                </span>


                                            </span>
                                        </th>

                                        <th
                                            className=""
                                        >
                                            <span className="tableHeadTextClass ">
                                                Amount
                                                <span className="cursor-pointer" onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleSort("amount");
                                                }
                                                }>
                                                    {getArrow("amount")}
                                                </span>
                                            </span>
                                        </th>

                                        <th
                                            className=""
                                        >
                                            <span className="tableHeadTextClass ">
                                                Type
                                                <span className="cursor-pointer" onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleSort("type");
                                                }
                                                }>
                                                    {getArrow("type")}
                                                </span>
                                            </span>
                                        </th>


                                        {role === "admin" && (
                                            <th className='w-[100px] '>
                                                <span className="tableHeadTextClass justify-center">Actions</span>
                                            </th>
                                        )}

                                    </tr>
                                </thead>

                                {/* ============================================================================ */}

                                <tbody>
                                    {sortedData.map((t) => (
                                        <tr key={t.id} className={`border-t h-8 ]  border-t-[var(--color-editInputBorder)] ${editId === t.id ? "bg-[var(--editInputBg)]" : ""}`}>

                                            {/* DATE */}
                                            <td>
                                                {editId === t.id ? (
                                                    <input
                                                        type='date'
                                                        className='tableInputBoxClass '
                                                        value={t.date}
                                                        onChange={(e) => handleChange(t.id, "date", e.target.value)}
                                                    />
                                                ) : (
                                                    t.date
                                                )}
                                            </td>

                                            {/* CATEGORY */}
                                            <td>
                                                {editId === t.id ? (
                                                    <input
                                                        className='tableInputBoxClass '
                                                        value={t.category}
                                                        onChange={(e) => handleChange(t.id, "category", e.target.value)}
                                                    />
                                                ) : (
                                                    t.category
                                                )}
                                            </td>

                                            {/* AMOUNT */}
                                            <td>
                                                {editId === t.id ? (
                                                    <input
                                                        className='tableInputBoxClass '
                                                        value={t.amount}
                                                        onChange={(e) => handleChange(t.id, "amount", (e.target.value))}
                                                    />
                                                ) : (
                                                    `₹${t.amount}`
                                                )}
                                            </td>

                                            {/* TYPE */}
                                            <td>
                                                {editId === t.id ? (

                                                    <div className="relative w-fit">
                                                        <select
                                                            className='tableInputBoxClass appearance-none bg-[var(--color-card)] text-[var(--color-text)] border border-[var(--color-border)] rounded-lg px-3 py-2 pr-8 focus:outline-none focus:border-[var(--color-focus-border)]'
                                                            value={t.type}
                                                            onChange={(e) => handleChange(t.id, "type", e.target.value)}
                                                        >
                                                            <option value="income">income</option>
                                                            <option value="expense">expense</option>
                                                        </select>

                                                        <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                                                            ▼
                                                        </span>
                                                    </div>
                                                ) : (
                                                    t.type
                                                )}
                                            </td>

                                            {/* ACTIONS */}
                                            {role === "admin" && (
                                                <td>
                                                    {editId === t.id ? (
                                                        <div className='tableIconDivClass'>
                                                            <IconComp className='text-yellow-400' onClick={() => handleSave(t.id)}>{saveIcon}</IconComp>
                                                            <IconComp className='text-blue-600' onClick={() => setEditId(null)}>{cancleIcon}</IconComp>
                                                        </div>
                                                    ) : (
                                                        <div className='tableIconDivClass'>
                                                            <IconComp className=' text-green-700' onClick={() => setEditId(t.id)}>{editIcon}</IconComp>
                                                            <IconComp className='text-red-700 ' onClick={() => handleDelete(t.id)}>{deleteIcon}</IconComp>
                                                        </div>
                                                    )}
                                                </td>
                                            )}



                                        </tr>
                                    ))}


                                    {/* NEW ROW */}
                                    {newRow && (
                                        <tr className="border-t h-8 border-[var(--color-editInputBorder)] bg-[var(--editInputBg)] ">
                                            <td>
                                                <input
                                                    type='date'
                                                    className='tableInputBoxClass '
                                                    value={newRow.date}
                                                    onChange={(e) =>
                                                        setNewRow({ ...newRow, date: e.target.value })
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    className='tableInputBoxClass '
                                                    value={newRow.category}
                                                    onChange={(e) =>
                                                        setNewRow({ ...newRow, category: e.target.value })
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    className='tableInputBoxClass '
                                                    value={newRow.amount}
                                                    onChange={(e) =>
                                                        setNewRow({ ...newRow, amount: (e.target.value) })
                                                    }
                                                />
                                            </td>
                                            <td>

                                                <div className="relative w-fit">
                                                    <select
                                                        className='tableInputBoxClass appearance-none bg-[var(--color-card)] text-[var(--color-text)] border border-[var(--color-border)] rounded-lg px-3 py-2 pr-8 focus:outline-none focus:border-[var(--color-focus-border)]'
                                                        value={newRow.type}
                                                        onChange={(e) =>
                                                            setNewRow({ ...newRow, type: e.target.value })
                                                        }
                                                    >
                                                        <option value="income">income</option>
                                                        <option value="expense">expense</option>
                                                    </select>

                                                    <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                                                        ▼
                                                    </span>
                                                </div>

                                            </td>
                                            <td>
                                                <div className='tableIconDivClass'>
                                                    <IconComp className='text-emerald-500' onClick={handleAdd}>{addIcon}</IconComp>
                                                    <IconComp className='text-red-800' onClick={() => setNewRow(null)}>{cancleIcon}</IconComp>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>

                                {/* ============================================================================ */}

                            </table>
                        </div>

                    )}


                    {/* ==================================================================================================== */}


                    {
                        role === "admin" && (

                            <ButtonComp className='max-w-[150px] mt-4 text-[var(--color-button-text)] bg-[var(--color-button-bg)]' onClick={() =>
                                setNewRow({
                                    id: Date.now(),
                                    date: "",
                                    category: "",
                                    amount: "",
                                    type: "expense",
                                })
                            }>
                                Add Transaction
                            </ButtonComp>
                        )}

                    <div className="flex gap-2 my-3 justify-end items-center">
                        <ButtonComp
                            onClick={exportToJSON}
                            className="font-normal px-3 py-1 rounded-md border text-[var(--color-inputPlaceHolder)] border-[var(--color-border)] bg-[var(--color-card)]"
                        >
                            Export JSON
                        </ButtonComp>

                        <ButtonComp
                            onClick={exportToCSV}
                            className="font-normal px-3 py-1 rounded-md border text-[var(--color-inputPlaceHolder)] border-[var(--color-border)] bg-[var(--color-card)]"
                        >
                            Export CSV
                        </ButtonComp>

                    </div>

                </div>
            </CardComp >
        </section >
    )
}

export default TransactionsCards
