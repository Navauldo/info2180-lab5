document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('lookup').addEventListener('click', function() {
        const country = document.getElementById('country').value;
        fetchData(country, 'countries');
    });
    
    document.getElementById('lookupCities').addEventListener('click', function() {
        const country = document.getElementById('country').value;
        fetchData(country, 'cities');
    });
    
    function fetchData(country, lookupType) {
        const url = `world.php?country=${encodeURIComponent(country)}&lookup=${lookupType}`;
        
        fetch(url)
            .then(response => response.text())
            .then(data => {
                document.getElementById('result').innerHTML = data;
            })
            .catch(error => {
                console.error('Error:', error);
                document.getElementById('result').innerHTML = 'Error loading data';
            });
    }
});