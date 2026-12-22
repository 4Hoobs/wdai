import { useState } from "react";

interface Student {
  name: string;
  surname: string;
  year: number;
}
export function Studenci() {
  const Students: Student[] = [
    { name: "Jan", surname: "Kowalski", year: 2022 },
    { name: "Anna", surname: "Nowak", year: 2023 },
    { name: "Piotr", surname: "Wiśniewski", year: 2021 },
  ];

  return (
    <table>
      <thead>
        <tr>
          <th>Imię</th>
          <th>Nazwisko</th>
          <th>Rocznik</th>
        </tr>
      </thead>
      <tbody>
        {Students.map((student, index) => (
          <tr key={index}>
            <td>{student.name}</td>
            <td>{student.surname}</td>
            <td>{student.year}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
interface AddProps {
  onAdd: (newStudent: Student) => void;
}
function Dodawanie({ onAdd }: AddProps) {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [year, setYear] = useState("");
  const serviceSend = (e: React.SubmitEvent) => {
    e.preventDefault();
    const yearNum = Number(year);
    if (isNaN(yearNum)) {
      alert("Rocznik musi być liczbą!");
      return;
    }
    onAdd({ name: name.trim(), surname: surname.trim(), year: yearNum });
    setName("");
    setSurname("");
    setYear("");
  };

  return (
    <div>
      <form onSubmit={serviceSend}>
        <input
          type="text"
          placeholder="Imię"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Nazwisko"
          value={surname}
          onChange={(e) => setSurname(e.target.value)}
        />
        <input
          type="text"
          placeholder="Rocznik"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        <button type="submit">Dodaj</button>
      </form>
    </div>
  );
}

export function StudentManager() {
  const [students, setStudents] = useState<Student[]>([
    { name: "Jan", surname: "Kowalski", year: 2022 },
    { name: "Anna", surname: "Nowak", year: 2023 },
    { name: "Piotr", surname: "Wiśniewski", year: 2021 },
  ]);

  const addStudent = (newStudent: Student) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Imię</th>
            <th>Nazwisko</th>
            <th>Rocznik</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{student.surname}</td>
              <td>{student.year}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Dodawanie onAdd={addStudent} />
    </div>
  );
}
