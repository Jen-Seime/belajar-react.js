import type { ReactNode } from "react"


interface PropTypes {
    children: ReactNode
    type?: "button" | "submit" | "reset"
    onClick?: () => void
    onChange?: () => void
    
}



const Button = (props: PropTypes) => {
    const { children, type, onClick, onChange } = props
    

    return (
        <button type={type} onClick={onClick} onChange={onChange} className={`bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded `}>
            {children} 
        </button>
    )
}

export default Button