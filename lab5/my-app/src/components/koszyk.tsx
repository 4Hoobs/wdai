interface ProduktProps {
  name: string;
}
function Produkt(props: ProduktProps) {
  return <p>{props.name}</p>;
}

export function Koszyk() {
  return (
    <div>
      <h2>Mój koszyk</h2>
      <Produkt name="Jabłko" />
      <Produkt name="Gruszka" />
      <Produkt name="Banan" />
      <Produkt name="Pomarańcza" />
      <Produkt name="Winogrona" />
    </div>
  );
}

export function NowyKoszyk(){
    const Produkty = ['Jabłko', 'Gruszka', 'Banan', 'Pomarańcza', 'Winogrona'];
    return (
    <div>
      <h2>Mój nowy koszyk</h2>
      {Produkty.map((productName,index) => (
        <Produkt key={index} name={productName} />
      ))}
    </div>
  );
}
