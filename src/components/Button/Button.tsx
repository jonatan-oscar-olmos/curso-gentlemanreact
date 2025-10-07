import "./Button.css"


interface Props {
    label:string,
    parenMethod: () => void

}
export const Button = ({label, parenMethod}: Props) => {


    return (
        
    <button className="custom-button"  onClick={parenMethod}>
     {label}
        </button>
        )
}

