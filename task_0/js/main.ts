interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}

const student1: Student = {
  firstName: 'Alice',
  lastName: 'Smith',
  age: 20,
  location: 'New York',
};

const student2: Student = {
  firstName: 'Bob',
  lastName: 'Johnson',
  age: 22,
  location: 'Los Angeles',
};

const studentsList: Student[] = [student1, student2];

document.addEventListener('DOMContentLoaded', () => {
  const table = document.createElement('table');
  const tableHead = table.createTHead();
  const tableBody = table.createTBody();

  const headerRow = tableHead.insertRow();
  const header1 = document.createElement('th');
  header1.textContent = 'First Name';
  headerRow.appendChild(header1);
  const header2 = document.createElement('th');
  header2.textContent = 'Location';
  headerRow.appendChild(header2);

  studentsList.forEach((student) => {
    const row = tableBody.insertRow();
    const cell1 = row.insertCell();
    const cell2 = row.insertCell();
    cell1.textContent = student.firstName;
    cell2.textContent = student.location;
  });

  document.body.appendChild(table);
});
