const form = document.getElementById("noteForm");
const notesInput = document.getElementById("notesInput");
const notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(sessionStorage.getItem("notes")) || [];

function renderNotes() {
  notesContainer.innerHTML = "";

  notes.forEach((note, index) => {
    const noteDiv = document.createElement("div");
    noteDiv.classList.add("note");

    const textSpan = document.createElement("span");
    textSpan.textContent = note;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      deleteNote(index);
    });
    noteDiv.appendChild(textSpan);
    noteDiv.appendChild(deleteBtn);

    notesContainer.appendChild(noteDiv);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const note = notesInput.value.trim();

  if (note === "") {
    alert("Please enter a note.");
    return;
  }

  notes.push(note);
  notesInput.value = "";

  sessionStorage.setItem("notes", JSON.stringify(notes));
  renderNotes();
});

function deleteNote(index) {
  notes.splice(index, 1);
  sessionStorage.setItem("notes", JSON.stringify(notes));
  renderNotes();
}

renderNotes();
