function Die(props) {
    const styles = {
        backgroundColor: props.isHeld ? "lightgreen" : "white"
    }
    return (
        <button 
            onClick={props.hold} 
            style={styles} 
            className="bg-white rounded-md aspect-square w-10 m-5 shadow-xl cursor-pointer"
            >
            {props.value} 
        </button>
    );
}

export default Die;