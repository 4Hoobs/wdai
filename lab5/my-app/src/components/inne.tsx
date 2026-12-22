import { useState } from "react";

export function Ternary(){
    let a = true;
    let b = false;
    return (
        <>
        {a ? <div>A jest prawdziwe</div> : <div>A jest fałszywe</div>}
        {b ? <div>B jest prawdziwe</div> : <div>B jest fałszywe</div>}
        </>
    )
}
export function Aktualizacja(){
    const [product, setProduct] = useState({ name: 'Pomidor', price: 50 });
    const changePrice = ()=>{
        setProduct((prev) => ({
            ...prev,
            price: 100,
        })); // ({}) wraps the function as an object
    };
    return (
    <div>
      <div>
        Aktualnie {product.name} kosztuje {product.price}
      </div>
      <button onClick={changePrice}>Zmień cenę</button>
    </div>
  );
}