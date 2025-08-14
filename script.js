let enrolledCourses = JSON.parse(localStorage.getItem('enrolledCourses')) || [];

function enrollCourse(courseName) {
    if (!enrolledCourses.includes(courseName)) {
        enrolledCourses.push(courseName);
        localStorage.setItem('enrolledCourses', JSON.stringify(enrolledCourses));
        alert(`You have enrolled in ${courseName}`);
    } else {
        alert(`You are already enrolled in ${courseName}`);
    }
}

if (document.getElementById('progress-list')) {
    const list = document.getElementById('progress-list');
    enrolledCourses.forEach(course => {
        const li = document.createElement('li');
        li.textContent = `${course} - 0% completed`;
        list.appendChild(li);
    });
}
