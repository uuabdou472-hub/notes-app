const form = document.getElementById("form");
const titleInput = document.getElementById("title");
const textInput = document.getElementById("text");
const notesDiv = document.getElementById("notes");

let notes = JSON.parse(localStorage.getItem("notes") || "[]");

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function showNotes() {
  notesDiv.innerHTML = "";

  notes.forEach(function (note, index) {
    const card = document.createElement("div");
    card.className = "note";

    const title = document.createElement("h3");
    title.textContent = note.title;

    const text = document.createElement("p");
    text.textContent = note.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete";
    deleteButton.textContent = "حذف";
    deleteButton.addEventListener("click", function () {
      if (confirm("هل تريد حذف هذه الملاحظة؟")) {
        notes.splice(index, 1);
        saveNotes();
        showNotes();
      }
    });

    card.append(title, text, deleteButton);
    notesDiv.append(card);
  });
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  notes.push({ title: titleInput.value, text: textInput.value });
  saveNotes();
  form.reset();
  showNotes();
});
showNotes();