// Data array
const data = [
    { rank: 1, Roll: "0245cds015", name: "Rahul Kumar", marks: 95, linkedin: "https://linkedin.com", github: "https://github.com" },
    { rank: 2, Roll: "0245cds015", name: "Ankit Singh", marks: 88, linkedin: "https://linkedin.com", github: "https://github.com" },
    { rank: 3, Roll: "0245cds015",name: "Sneha Verma", marks: 82, linkedin: "https://linkedin.com", github: "https://github.com" },
    { rank: 4, Roll: "0245cds015", name: " tikal Verma", marks: 72, linkedin: "https://linkedin.com", github: "https://github.com" },
    { rank: 5, Roll: "0245cds015", name: " sefali Verma", marks: 62, linkedin: "https://linkedin.com", github: "https://github.com" },
    { rank: 5, Roll: "0245cds015", name: " aarav rani", marks: 62, linkedin: "https://linkedin.com", github: "https://github.com" }
];

// Function to render table
function renderTable(filteredData) {
    const table = document.getElementById('dataTable');
    table.innerHTML = `
        <thead>
            <tr>
                <th>Rank</th>
                <th>Roll No</th>
                <th>Name</th>
                <th>Marks</th>
                <th>LinkedIn</th>
                <th>GitHub</th>
                <th>email</th>
            </tr>
        </thead>
        <tbody>
            ${filteredData.map(item => `
                <tr>
                    <td>${item.rank}</td>
                    <td>${item.Roll}</td> 
                    <td>${item.name}</td>
                    <td>${item.marks}</td>
                    <td><a href="${item.linkedin}" target="_blank">LinkedIn</a></td>
                    <td><a href="${item.github}" target="_blank">GitHub</a></td>
                     <td><a href="${item.email}" target="black">email</a></td>
                </tr>
            `).join('')}
        </tbody>
    `;
}

// Function to search data
function searchData() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    
    if (searchInput === '') {
        renderTable(data);
    } else {
        const filteredData = data.filter(item => 
            item.name.toLowerCase().includes(searchInput) ||
            item.rank.toString().includes(searchInput) ||
            item.marks.toString().includes(searchInput) ||
            item.Roll.toLowerCase().includes(searchInput)
        );
        renderTable(filteredData);
    }
}

// Event listener for search input
document.addEventListener('DOMContentLoaded', function() {
    renderTable(data);
    
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('keyup', searchData);
    searchInput.addEventListener('input', searchData);
});