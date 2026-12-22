import React from 'react';
import logo from './logo.svg';
import './App.css';
import { Koszyk, NowyKoszyk } from './components/koszyk';
import { Licznik, LicznikSave, NowyLicznik } from './components/liczniki';
import { Formularz,Haslo, Logowanie } from './components/formularze';
import { Aktualizacja, Ternary } from './components/inne';
import { Studenci, StudentManager } from './components/studenci';
import { LicznikEffect, Odliczanie, Tytul } from './components/efekty';
import { Komentarz, Komentarze } from './components/produkty';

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
      <Studenci/>
      <StudentManager />
      <LicznikEffect/>
      <Tytul/>
      <Odliczanie/>
      <div style={{ padding: '20px' }}>
      <Komentarz
        id={1}
        postId={42}
        body="Świetny materiał, wszystko w końcu zrozumiałem!"
        likes={12}
        user={{
          id: 101,
          username: 'jankowalski',
          fullName: 'Jan Kowalski',
        }}
      />
      <Komentarze/>
      <LicznikSave/>
    </div>
    </div>
  );
}

export default App;
