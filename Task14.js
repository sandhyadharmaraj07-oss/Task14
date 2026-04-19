// 1. Select the elements
const title = document.getElementById('heading');
const btn = document.getElementById('myBtn');

// 2. Add the interaction
btn.addEventListener('click', () => {
    // 3. Perform the manipulation
    title.textContent = "DOM Manipulation Successful!";
    title.style.color = "blue";
    document.body.style.backgroundColor = "#f4f4f4";
    console.log("The button was clicked!");
});