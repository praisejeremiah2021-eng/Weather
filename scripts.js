
    
      const errEl = document.getElementById("err");
      const resultEl = document.getElementById("result");
      const weatherloading = (count = 1) => {
        resultEl.innerHTML = Array.from({ length: count })
          .map(
            () => `
            <div class="skel-card">
              <div class="skeleton" style="width: 45%; height: 18px;"></div>
              <div class="skeleton" style="width: 70%; height: 14px;"></div>
              <div class="skeleton" style="width: 55%; height: 14px;"></div>
              <div class="skeleton" style="width: 40%; height: 14px;"></div>
            </div>
          `,
          )
          .join("");
      };


      const getWeather = async () => {
        const city = document.getElementById("cityInput").value.trim();


        if (!city) {
          errEl.textContent = "Please enter a city.";
          return;
        }


        errEl.textContent = "";
        weatherloading()
        // resultEl.textContent = "Loading...";


        try {
          // Step 1 — convert city name to lat/lon
          const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
          );
          const geoData = await geoRes.json();


          if (!geoData.results || geoData.results.length === 0) {
            errEl.textContent = `City "${city}" not found. Try another.`;
            resultEl.textContent = "";
            return;
          }


          const { latitude, longitude, name, country } = geoData.results[0];


          // Step 2 — use lat/lon to get weather
          const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
          );
          const weatherData = await weatherRes.json();
          const w = weatherData.current_weather;


          resultEl.innerHTML = `
            <h2>${name}, ${country}</h2>
            <p> 🌡 Temperature: ${w.temperature}°C</p>
            <p> 🌬 Wind Speed: ${w.windspeed} km/h</p>
            <p> 🧭 Wind Direction: ${w.winddirection}°</p>
            <p> ☁ Weather Code: ${w.weathercode}</p>
          `;
        } catch (error) {
          errEl.textContent = `Something went wrong: ${error.message}`;
          resultEl.textContent = "";
        }
      };
