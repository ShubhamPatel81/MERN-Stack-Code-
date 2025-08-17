// @ts-nocheck
const cityName = document.getElementById("cityname");
const submitbutton = document.getElementById("submitbutton");
const city_name = document.getElementById("city_name");
const temp = document.getElementById("temp");
const temp_status = document.getElementById("temp_status");

const getInfo = async (event) => {
    event.preventDefault();
    // @ts-ignore
    let cityVal = cityName.value;

    if (cityVal === "") {
        // @ts-ignore
        city_name.innerText = `write the name before search`;
    } else {
        try {
            let url = `api.weatherapi.com/v1/current.json?key=ba7f57a5c5fa4dad94150801232910&q=${cityname}&aqi=no`;
            const response = await (fetch(url));
            const data = await response.json();
            const arrData = [data];
            city_name.innerText = `${arrData[0].name},${arrData[0].sys.country}`;
            temp.innerText = arrData[0].main.temp;
            temp_status.innerText = arrData[0].weather.main;

        }
        catch {
            // @ts-ignore
            city_name.innerText = `write the name before search PROPERLY`;
        }
    }
}
// const submitbutton  = document.getElementById("submitbutton");
submitbutton.addEventListener("click", getInfo);