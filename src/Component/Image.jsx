
const Image=({img,bg,height,margin,br ,padding,border,color ,width}) => {
    return(
        <>
        <img src={img} alt="arror" style={{backgroundColor:bg, height:height,borderRadius:br ,padding:padding ,margin:margin,border:border ,color:color,width:width}} />
        </>
    )
}

export default Image;