import "../Component/Card.css";
// import Right from "../assets/Right.png"
const Card = ({ title, text, variant, fs, width, height, img, color ,bg }) => {
  return (
    <div className={`card ${variant} container`} style={{ width: width, height: height,background:bg}} >

      <p className="paraCard" style={{ fontSize: fs, color: color }}>{title}</p>
      {text && <p className="paraCard" style={{ color: color }}>{text}</p>}
    </div>

  );
};

export default Card;


