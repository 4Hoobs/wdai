import { useEffect, useState } from "react";

export function Licznik(){
    const [count,setCount] = useState(0);
    return(
        <div>
            <div>{count}</div>
            <button onClick={() => setCount(count+1)}>Dodaj</button>
        </div>
    )
}
interface PrzyciskProps{
    onAdd: () => void;
}
function Przycisk(props: PrzyciskProps){
    return <button onClick={props.onAdd}>Dodaj</button>
}
export function NowyLicznik(){
    const [count,setCount] = useState(0);
    const incrementCounter = () => {
        setCount(count+1)
    }
    return(
        <div>
            <div>{count}</div>
            <Przycisk onAdd={incrementCounter}/>
        </div>
    )
}

export function LicznikSave(){
    const [count,setCount] = useState<number>(()=>{
        const saved = localStorage.getItem('licznik');
        return saved !== null ? Number(saved) : 0;
    });

    useEffect(()=>{
        localStorage.setItem('licznik',String(count));
    },[count]);
    return(
        <div>
            <div>{count}</div>
            <button onClick={() => setCount(count+1)}>Dodaj</button>
        </div>
    )
}
