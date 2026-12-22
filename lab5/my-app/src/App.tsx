import React from 'react';
import logo from './logo.svg';
import './App.css';
import { Koszyk, NowyKoszyk } from './components/koszyk';
import { Licznik, NowyLicznik } from './components/liczniki';
import { Formularz,Haslo, Logowanie } from './components/formularze';
import { Aktualizacja, Ternary } from './components/inne';

function App() {
  return (
    <div className="App">
      <Koszyk/>
      <NowyKoszyk/>
      <Licznik/>
      <NowyLicznik/>
      <Formularz/>
      <Haslo/>
      <Logowanie/>
      <Ternary/>
      <Aktualizacja/>
    </div>
  );
}

export default App;
