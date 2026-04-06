
import { motion, type MotionProps, type Variants } from "framer-motion";



const ButtonCompVariants: Variants = {
    offscreen: {
        opacity: 0,
        scale: 0.5,
    },
    hover: {
        scale: 1.1,
        transition: {
            duration: 0.2
        }
    },
    onscreen: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.3,
        },
    },
};


type ButtonProps = MotionProps & Omit<
    React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>,
    "onClick"
> &
    Partial<{
        className: string;
        onClick: () => void;
    }>;


const ButtonComp: React.FC<React.PropsWithChildren<ButtonProps>> = ({
    children,
    className = "",
    ...restProps
}) => {
    return (
        <motion.button
            className={`cursor-pointer flex justify-center items-center font-bold text-sm p-2 rounded-lg ${className} `}
            {...restProps}

            variants={ButtonCompVariants}
            initial="offscreen"
            animate="onscreen"
            whileHover="hover"

        >
            {children}
        </motion.button>
    )
}

export default ButtonComp