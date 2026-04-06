import { motion, type Variants } from "framer-motion";



const IconCompVariants: Variants = {
    offscreen: {
        opacity: 0,
        scale: 0.5,
    },
    hover: {
        scale: 1.1,
        rotate: 360,
        transition: {
            duration: 0
        }
    },
    onscreen: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.8
        }
    }
};


export type IconCompProps = Partial<{
    className?: string;
    onClick?: () => void
}>

const IconComp: React.FC<React.PropsWithChildren<IconCompProps>> = ({ children, className = "",
    ...restProps }) => {
    return (
        <motion.span className={`cursor-pointer font-bold text-2xl scale-90 hover:scale-100  ${className}`}  {...restProps}
            initial="offscreen"
            whileInView="onscreen"
            whileHover="hover"
            variants={IconCompVariants}
        >
            {children}
        </motion.span>
    )
}

export default IconComp