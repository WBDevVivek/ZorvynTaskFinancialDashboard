import { motion, type Variants } from "framer-motion";


const CardCompVariants: Variants = {
    offscreen: {
        opacity: 0,
        scale: 0.5,
    },
    onscreen: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.6
        }
    }
};


type CardCompProps = {
    className: string;

}


const CardComp: React.FC<React.PropsWithChildren<CardCompProps>> = ({
    children,
    className = "",
    ...restProps
}) => {

    return (
        <>
            <motion.div className={`block rounded-md hover:rounded-xl border border-gray-300 hover:border-gray-400 transition-all
 my-3 shadow-sm ${className} `}

                {...restProps}

                initial="offscreen"
                whileInView="onscreen"
                variants={CardCompVariants}
            >

                {children}
            </motion.div>
        </>
    )
}

export default CardComp