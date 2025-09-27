const apiKey = "0f38dc78d02245a4b2214034252709";

async function weatherFn(cName) {
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(cName)}`;
    try {
        const res = await fetch(url);
        const data = await res.json();
        if (res.ok) {
            weatherShowFn(data);
        } else {
            alert('City not found, try again');
        }
    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
}

function weatherShowFn(data) {
    $('#date').text(moment().format('MMMM Do YYYY, h:mm:ss a'));
    $('#Temperature').html(`${data.current.temp_c}°C`);
    $('#description').text(data.current.condition.text);
    $('#wind').html(`Wind Speed: ${data.current.wind_kph} kph`);
    $('#result').fadeIn();
}

document.getElementById("button").addEventListener("click", () => {
    const city = document.getElementById("city").value;
    weatherFn(city);
});