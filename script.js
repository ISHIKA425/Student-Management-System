const API_URL = "http://localhost:5000/api/students";

async function getStudents() {
  try {
    const response = await fetch(API_URL);
    const students = await response.json();

    const studentList = document.getElementById("studentList");
    studentList.innerHTML = "";

    students.forEach((student) => {
      studentList.innerHTML += `
        <tr>
          <td>${student.name}</td>
          <td>${student.email}</td>
          <td>${student.course}</td>
          <td>${student.age}</td>
          <td>
            <button class="btn btn-warning btn-sm">Edit</button>
            <button class="btn btn-danger btn-sm">Delete</button>
          </td>
        </tr>
      `;
    });

  } catch (error) {
    console.log(error);
  }
}

getStudents();