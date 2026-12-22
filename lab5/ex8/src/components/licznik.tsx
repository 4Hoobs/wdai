import { useEffect, useState } from "react";

export function Licznik(){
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