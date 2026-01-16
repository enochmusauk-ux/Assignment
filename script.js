document.getElementById('skillForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form from submitting and reloading the page

    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const skills = Array.from(document.querySelectorAll('.skill-check:checked')).map(cb => cb.value);

    let output = `MY Name is: ${name} and i am: ${age}<br>Skills: ${skills.join(', ') || 'None'}`;
    document.getElementById('output').innerHTML = output;
});// End of script.js