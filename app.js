


function calculateAge() {
    const birthDate = document.getElementById("birthDate").value;
    const result = document.getElementById("result");

    if (birthDate === "") {
        result.innerHTML = " Please select your date of birth.";
        return;
    }

    const dob = new Date(birthDate);
    const today = new Date();

    if (dob > today) {
        result.innerHTML = " Future date is not allowed.";
        return;
    }

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
        months--;
        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();

        days += previousMonth;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerHTML = `
        <p>🎉 You are:</p>
        <h2>${years} Years</h2>
        <h2>${months} Months</h2>
        <h2>${days} Days Old</h2>
    `;
}