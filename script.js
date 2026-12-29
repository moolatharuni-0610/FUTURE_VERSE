document
.getElementById("careerForm")
.addEventListener("submit", async(e)=>{

    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        cgpa: document.getElementById("cgpa").value,
        interest: document.getElementById("interest").value
    };

    const response = await fetch(
        "http://localhost:5000/predict",
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        }
    );

    const result = await response.json();

    document.getElementById("result").innerHTML=`
        <h3>Career Prediction Report</h3>
        <p><b>Career:</b> ${result.career}</p>
        <p><b>Skill Gap:</b> ${result.skillGap}</p>
        <p><b>Learning Path:</b> ${result.learningPath}</p>
        <p><b>Readiness Score:</b> ${result.score}%</p>
    `;
});