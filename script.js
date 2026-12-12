
// Show and hide career goal
function showGoal() {
    var goal = document.getElementById("careerGoal");

    if (goal.style.display == "none") {
        goal.style.display = "block";
    } else {
        goal.style.display = "none";
    }
}

// Show and hide project details
function showDetails(projectId, button) {
    var project = document.getElementById(projectId);

    if (project.style.display == "none") {
        project.style.display = "block";
        button.innerHTML = "Hide Details -";
    } else {
        project.style.display = "none";
        button.innerHTML = "View Details +";
    }
}
