import "../Component/Button.css";
const Button = ({btn,bg,color,width,height,margin_l,padding}) => {
    return(
        <>
        <button type="button" className="button1" style={{backgroundColor:bg, width:width, height:height,color:color,marginLeft:margin_l,padding:padding,}}>{btn}</button>
        
        </>
    )
}

export default Button;