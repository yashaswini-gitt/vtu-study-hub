

// Display semester cards

const semesterGrid = document.getElementById("semesterGrid");

function displaySemesters() {

    semesterGrid.innerHTML = "";

    academicData.semesters.forEach(semester => {

        const card = document.createElement("button");

        card.className = "semester-card";

        card.innerHTML = `
            <span class="semester-number">
                ${semester.id}
            </span>
            <h3>${semester.name}</h3>
            <p>2025 Scheme</p>
        `;

        card.addEventListener("click", () => {
            displaySubjects(semester);
        });

        semesterGrid.appendChild(card);

    });
}

// Display subjects

function displaySubjects(semester) {

    const subjectSection =
        document.getElementById("subjectSection");

    const subjectList =
        document.getElementById("subjectList");

    subjectSection.style.display = "block";
    document.getElementById("subjectDetails").style.display="none";

    subjectList.innerHTML = "";

    document.getElementById("selectedSemester").textContent =
        semester.name;

    if (semester.subjects.length === 0) {

        subjectList.innerHTML = `
            <p class="empty-message">
                Subject details are being added.
                Check back soon!
            </p>
        `;

        return;
    }

    semester.subjects.forEach(subject => {

        const subjectCard = document.createElement("div");

        subjectCard.className = "subject-card";

        subjectCard.innerHTML = `
            <h3>${subject.name}</h3>
            <p>${subject.code || "Subject code pending"}</p>
            <span class="view-subject"> View Resources </span>
        `;
        subjectCard.addEventListener("click",()=>
        { displaySubjectDetails(subject);

        });

        subjectList.appendChild(subjectCard);

    });

}
function displaySubjectDetails(subject) {

    const subjectSection =
        document.getElementById("subjectSection");

    const subjectDetails =
        document.getElementById("subjectDetails");

    subjectSection.style.display = "none";
    subjectDetails.style.display = "block";

    document.getElementById("subjectTitle").textContent =
        subject.name;

    document.getElementById("subjectCode").textContent =
        subject.code || "Subject code pending";

}


// Back button navigation

document.getElementById("backToSubjects").addEventListener("click", () => {

    document.getElementById("subjectDetails").style.display = "none";

    document.getElementById("subjectSection").style.display = "block";

});

// Initialize dashboard

displaySemesters();
