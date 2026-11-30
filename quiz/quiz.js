// Function to calculate grade based on total score
function calculateGrade(total) {
  if (total >= 80 && total <= 100) return 'A';
  if (total >= 70 && total <= 79) return 'B';
  if (total >= 60 && total <= 69) return 'C';
  if (total >= 50 && total <= 59) return 'D';
  if (total >= 0 && total <= 49) return 'F';
  return '';
}

// Function to render the student score table
function renderTable() {
  const tbody = document.getElementById('studentTableBody');
  tbody.innerHTML = '';

  students.forEach((student, index) => {
    const tr = document.createElement('tr');

    // ID
    const tdId = document.createElement('td');
    tdId.textContent = student.id;
    tr.appendChild(tdId);

    // Name
    const tdName = document.createElement('td');
    tdName.className = 'text-start';
    tdName.textContent = student.name;
    tr.appendChild(tdName);

    // Midterm (editable)
    const tdMidterm = document.createElement('td');
    tdMidterm.className = 'editable-cell';
    tdMidterm.textContent = student.midterm;
    tdMidterm.title = 'Click to edit midterm score (0 - 50)';
    tdMidterm.addEventListener('click', function () {
      makeEditable(tdMidterm, index, 'midterm');
    });
    tr.appendChild(tdMidterm);

    // Final (editable)
    const tdFinal = document.createElement('td');
    tdFinal.className = 'editable-cell';
    tdFinal.textContent = student.final;
    tdFinal.title = 'Click to edit final score (0 - 50)';
    tdFinal.addEventListener('click', function () {
      makeEditable(tdFinal, index, 'final');
    });
    tr.appendChild(tdFinal);

    // Total (only shown if calculated/updated)
    const tdTotal = document.createElement('td');
    tdTotal.textContent = student.total !== undefined ? student.total : '';
    tr.appendChild(tdTotal);

    // Grade (only shown if calculated/updated)
    const tdGrade = document.createElement('td');
    tdGrade.textContent = student.grade !== undefined ? student.grade : '';
    tr.appendChild(tdGrade);

    tbody.appendChild(tr);
  });
}

// Function to turn a score cell into an editable number input
function makeEditable(cell, studentIndex, field) {
  // If already editing, ignore
  if (cell.querySelector('input')) return;

  const student = students[studentIndex];
  const currentValue = student[field];

  const input = document.createElement('input');
  input.type = 'number';
  input.min = '0';
  input.max = '50';
  input.className = 'form-control form-control-sm score-input';
  input.value = currentValue;

  cell.innerHTML = '';
  cell.appendChild(input);
  input.focus();
  input.select();

  let isFinished = false;

  function finish(save) {
    if (isFinished) return;
    isFinished = true;

    if (save) {
      const val = input.value.trim();
      const num = Number(val);

      // Score Validation: 0 to 50
      if (val !== '' && !isNaN(num) && num >= 0 && num <= 50) {
        student[field] = num;
        student.total = Number(student.midterm) + Number(student.final);
        student.grade = calculateGrade(student.total);
      }
      // If invalid, the application does not update student data
    }

    renderTable();
  }

  // Confirm on Enter, Cancel on Escape
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      finish(true);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      finish(false);
    }
  });

  // Cancel editing when clicking outside
  input.addEventListener('blur', function () {
    finish(false);
  });
}

// Initial table render when page loads
document.addEventListener('DOMContentLoaded', renderTable);
