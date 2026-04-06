
import CardComp from "../components/CardComp"
import IconComp from "../components/IconComp"
import { useZorvynContextState } from "../context/useZorvynContextState";
import { darkModeIcon, lightModeIcon } from "../data/icon";

const HeaderCards = () => {

    const {
        role,
        setRole,
        darkMode,
        setDarkMode,
        showHeader
    } = useZorvynContextState();

    return (
        // <CardComp className='rounded-se-4xl rounded-ss-4xl '>
        <CardComp className={` rounded-se-4xl rounded-ss-4xl sticky top-0 z-50 transition-transform duration-300 bg-[var(--color-bg)]/80 backdrop-blur-md border-b border-[var(--color-border)] ${showHeader ? "translate-y-0" : "-translate-y-full  "}
  `}>

            {/* <CardComp className='rounded-se-4xl rounded-ss-4xl sticky top-0 z-50 bg-[var(--color-bg)] border-b border-[var(--color-border)] px-5 py-3'> */}

            <header className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-1 my-1 sm:my-3 mx-5 '>

                <div className='flex justify-start items-center '>

                    <h1 className='text-lg sm:text-2xl md:text-3xl font-bold '>Financial Dashboard</h1>

                </div>


                <div className='flex justify-end items-center gap-5 '>

                    {/* mode Switch */}
                    <span
                        onClick={() => setDarkMode(!darkMode)}
                    >
                        {darkMode ?

                            <IconComp className='bg-[var(--color-card)] border-[var(--color-border)'>{lightModeIcon}</IconComp>
                            :
                            <IconComp className='bg-[var(--color-card)] border-[var(--color-border)'>{darkModeIcon}</IconComp>
                        }
                    </span>
                    {/* mode Switch */}

                    {/* Role Switch */}
                    <div className="relative">
                        <select
                            className="cursor-pointer text-sm sm:text-base font-bold appearance-none bg-[var(--color-card)] text-[var(--color-text)] border border-[var(--color-border)] rounded-lg focus:outline-none focus:border-[var(--color-focus-border)] hover:border-gray-400 scale-95 sm:hover:scale-105  py-2 lg:py-4 pl-2 sm:pl-4 pr-6 sm:pr-8"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="viewer">Viewer</option>
                            <option value="admin">Admin</option>
                        </select>
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                            ▼
                        </span>
                    </div>
                    {/* Role Switch */}

                </div>


            </header>
        </CardComp>
    )
}

export default HeaderCards
