const Event = (props) => {
    return(
        <td className={"Event"}><h5>{props.event}</h5><img src={props.imgsource}></img><h6>{"By "+props.creator}</h6><a href={props.buttonLink}><button>Purchase Game</button></a></td>


    )
}
export default Event;