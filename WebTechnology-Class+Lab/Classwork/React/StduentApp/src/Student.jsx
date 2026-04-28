function Student(){
    const fullname = "aditya shintre"
    return(
        <>
        <h3>Student Component</h3>
        <h1>{fullname}</h1>     
        </>
        
    )
}

function Student(props){
    return <h1> Name : {props.name}</h1>
}

export default Student;