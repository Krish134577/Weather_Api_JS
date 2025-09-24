let cityInput = document.querySelector("#cityInput");
let switchLoc = document.querySelector(".switchLoc");
let weatherIcon = document.querySelector("#bigicon");
let Temperature = document.querySelector("#temp");
let textTemp = document.querySelector("#Text");
let degIcon = document.querySelector("#tempDeg");
let myapikey = "62235082ed5cca4488d06415afe22a27";
let latitudeval = document.querySelector("#latitude");
let longitudeval = document.querySelector("#longitude");
let footer = document.querySelector(".footer");
let timeholders = document.querySelectorAll(".spans");
let tempholders = document.querySelectorAll(".endspans");
let iconholders = document.querySelectorAll(".icondivs");

let switchLocbtn = document.querySelector(".switchLoc");
// let currentHr = null;
// let cityInputVal = ''; 


// function iffi(){
//     findWeather(cityInput.value)
// }
// iffi();


cityInput.addEventListener("keydown", function(event){          
    if(event.key == "Enter"){ 
         
        if(cityInput.value != ''){
            findWeather(cityInput.value);
        } 
        // setTimeout(function(){
        //     cityInput.value = '';
        // },2000)
        
    }
})


longitudeval.addEventListener("keydown", function(e){
    if(e.key == "Enter"){  
    if(latitudeval.value != '' && longitudeval.value != ''){
            showWeather(latitudeval.value, longitudeval.value);
        } 
        
    }
})


switchLocbtn.addEventListener("click", function(){               //Location Button that detects user location automatically When user click on that button.
     setTimeout(() => {
        navigator.geolocation.getCurrentPosition((position) =>{
        // console.log(position.coords.latitude)
        // console.log(position.coords.longitude)
        latitudeval = position.coords.latitude;
        longitudeval = position.coords.longitude;
        showWeather(latitudeval, longitudeval); 
        
     })
    }, 500)
})

 
async function findWeather(cityInputVal) {

    try{   
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityInputVal}&appid=${myapikey}&units=metric`)
        let data = await response.json();
        console.log(data); 
        latitudeval = data.coord.lat;
        longitudeval =data.coord.lon;
        showWeather(latitudeval, longitudeval);
        document.querySelector("#Humidity").innerHTML = data.main.humidity;
        // textTemp.innerText = data.weather[0].main;  
        // BigiconFun(textTemp);

    }
    catch(error){
        console.log(error);
        // weatherIcon.src = "weatherIcon.src";
    }
}


let hr;
let cloudvar = ""
async function showWeather(latitude, longitude) {  
     try {

        if(cityInput.value == ''){
            let response1 = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${myapikey}&units=metric`)
            let data1 = await response1.json();
            console.log(data1);
            cityInput.value = data1.name;
            document.querySelector("#Humidity").innerHTML = data1.main.humidity;
            // textTemp.innerText = data1.weather[0].main;
            // Temperature.innerText = data1.main.temp; 
            BigiconFun(textTemp);
        } 

        
        let response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,weather_code&forecast_days=3`)
        let data = await response.json();
        console.log(data);

        let newdate  = new Date();                       // .getHours(), .getMinutes(), .getSeconds() to extract hr sec from the date object.
        hr = newdate.getHours();
        console.log("hr val is", hr);

        setTemp(hr, data);
        
    } catch (error) {
        console.log(error);
    }
 

}
 


function setTemp(hr, data){ 

    Temperature.innerText = data.hourly.temperature_2m[hr];
    let recenthr = hr; 

    for (const ele of timeholders) { 
        if(hr <= 12){
            let timestring = data.hourly.time[hr];
            console.log(timestring.slice(11,16));
            ele.innerText = `${timestring.slice(11,16)}AM`;
            if(hr == 12 ){
                ele.innerText = `${timestring.slice(11,16)}PM`;
            }
            hr = hr + 1; 
             
        } 
          
        else{
            // ele.innerText = `${newtime}:00PM`;
            // newtime++;
            switch (hr) {
                case 13:
                    ele.innerText = `1:00PM`;
                    hr++;
                    break;

                case 14:
                    ele.innerText = `2:00PM`;
                    hr++;
                    break;
                
                case 15:
                    ele.innerText = `3:00PM`;
                    hr++;
                    break;

                case 16:
                    ele.innerText = `4:00PM`;
                    hr++;
                    break;

                case 17:
                    ele.innerText = `5:00PM`;
                    hr++;
                    break;

                case 18:
                    ele.innerText = `6:00PM`;
                    hr++;
                    break;

                case 19:
                    ele.innerText = `7:00PM`;
                    hr++;
                    break;

                case 20:
                    ele.innerText = `8:00PM`;
                    hr++;
                    break;

                case 21:
                    ele.innerText = `9:00PM`;
                    hr++;
                    break;

                case 22:
                    ele.innerText = `10:00PM`;
                    hr++;
                    break;

                case 23:
                    ele.innerText = `11:00PM`;
                    hr++;
                    break;
                    
                case 24:
                    ele.innerText = `12:00AM`; 
                    hr = 1; 
                    break;
                default:
                    break;
            }
        }
       
         
    } 
    // console.log(recenthr);
    // timeholders[0].innerText = "Now";
    // timeholders[0].classList.toggle("extraclass");
    // document.querySelector("#footerDiv1").classList.toggle("extraclass");
    console.log("pre val of recenthr", recenthr);
    for (const ele of tempholders) {
          
        ele.innerText = data.hourly.temperature_2m[recenthr];
        recenthr++;
    }
     

     
recenthr -= 12; 
    for (const ele of iconholders) {
         
        console.log("After va of recenthr", recenthr);
        if(data.hourly.weather_code[recenthr] > 1 && data.hourly.weather_code[recenthr] < 4) {
            // clounds = "Clouds";
            BigiconFun("Clouds", ele); 
        }
        else if(data.hourly.weather_code[recenthr] == 1){
            BigiconFun("clear", ele);
        }
        else if(data.hourly.weather_code[recenthr] == 0){
            BigiconFun("SUN", ele);
        }
        else if(data.hourly.weather_code[recenthr] == 45 || data.hourly.weather_code[recenthr] == 48){
            BigiconFun("Fog", ele);
        }
        else if(data.hourly.weather_code[recenthr] == 65 || data.hourly.weather_code[recenthr] == 61 || data.hourly.weather_code[recenthr] == 63){
            BigiconFun("Rain", ele);
        }
        else if(data.hourly.weather_code[recenthr] == 80 || data.hourly.weather_code[recenthr] == 81 || data.hourly.weather_code[recenthr] == 82){
            BigiconFun("Rain showers", ele);
        }
        else if(data.hourly.weather_code[recenthr] == 95 || data.hourly.weather_code[recenthr] == 96 || data.hourly.weather_code[recenthr] == 99){
            BigiconFun("Thunderstorm", ele);
        }
        // else if(data.hourly.weather_code[hr]>94 && data.hourly.weather_code[hr]<100){
        //     BigiconFun("Thunderstorm", ele);
        // }
         
        recenthr++;
    }

    
    

}


let element; 
let count = 0;
function BigiconFun(textTempval, ele){
    // console.log("funtion called");
    element = ele;
     


    if(textTempval == "clear"){
                console.log("clear");
                if(count == 0){
                    weatherIcon.src = "sunny.png"
                    textTemp.innerText = "Clear";
                    // document.querySelector("#icondiv1").src = "sunny.png";
                }
                count++;
                element.src = "sunny.png";
                 
    }

    else if(textTempval == "SUN"){     // Continue Rain with constant intensity.
                console.log("SUN");
                if(count == 0){
                    weatherIcon.src = "sun.png";
                    textTemp.innerText = "Sunny";
                    // document.querySelector("#icondiv1").src = "sun.png";
                }
                count++;
                ele.src = "sun.png";
     }

    else if(textTempval == "Thunderstorm"){
                console.log("Thunderstorm");
                if(count == 0){
                    weatherIcon.src = "thunder.png";
                    textTemp.innerText = "Thunderstorm";
                    // document.querySelector("#icondiv1").src = "thunder.png";
                }
                count++;
                element.src = "thunder.png";
     }

    else if(textTempval == "Rain"){     // Continue Rain with constant intensity.
                console.log("Rain");
                if(count == 0){
                    weatherIcon.src = "rain.png";
                    textTemp.innerText = "Rain";
                    // document.querySelector("#icondiv1").src = "rain.png";
                }
                count++;
                ele.src = "rain.png";
     }
 
    else if(textTempval == "Rain showers"){               // Fast rain with heavy droplets
                console.log("Rain showers");
                if(count == 0){
                    weatherIcon.src = "Rain showers.png";
                    textTemp.innerText = "Rain showers";
                    // document.querySelector("#icondiv1").src = "Rain showers.png";
                }
                count++;
                ele.src = "Rain showers.png";
     }

    else if(textTempval == "drizzle"){                //rain with small droplets during day in pressence of sun.
                console.log("drizzle");
                if(count == 0){
                    weatherIcon.src = "Drizzle.png";
                    textTemp.innerText = "drizzle";
                    // document.querySelector("#icondiv1").src = "Drizzle.png";
                }
                count++;
                ele.src = "Drizzle.png";
                 
    }


    else if(textTempval == "Clouds"){
                console.log("Clouds");
                if(count == 0){
                    weatherIcon.src = "weather_12215476.png";
                    textTemp.innerText = "Clouds";
                    // document.querySelector("#icondiv1").src = "weather_12215476.png";
                }
                count++;
                element.src = "weather_12215476.png";
     }
     else if(textTempval == "Fog"){             
                console.log("Fog");
                if(count == 0){
                    weatherIcon.src = "haze.png";
                    textTemp.innerText = "Fog";
                    // document.querySelector("#icondiv1").src = "haze.png";
                }
                count++;
                ele.src = "haze.png";
     }

    //  switch (textTemp.innerText) {

    //             case 'clear':
    //             console.log("clear");
    //             weatherIcon.src = "clear-sky.png"
    //             element.src = "clear-sky.png";
    //             document.querySelector("#icondiv1").src = "clear-sky.png";
                
                
    //             break;

    //             case 'Thunderstorm':
    //             console.log("Thunderstorm");
    //             weatherIcon.src = 'thunder.png'; 
    //             element.src = "thunder.png";
    //             document.querySelector("#icondiv1").src = "thunder.png";
    //             break;

    //             case 'Drizzle':
    //             console.log("Drizzle");
    //             weatherIcon.src = 'cloudy.png';
    //             document.querySelector("#icondiv1").src = "cloudy.png";
    //             break;

    //             case 'Rain':
    //             console.log("Rain");
    //             weatherIcon.src = 'rain.png';
    //             ele.src = "rain.png";
    //             document.querySelector("#icondiv1").src = "rain.png";
                 
    //             break;

    //             case 'Snow':
    //             console.log("Snow");
    //             weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}10d@2x.png`;
    //             // document.querySelector("#icondiv1").src = "clear-sky.png";
    //             break; 

    //             case 'Mist':
    //             console.log("Mist");
    //             weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}10d@2x.png`;
    //             // document.querySelector("#icondiv1").src = "clear-sky.png";
    //             break;

    //             case 'Smoke':
    //             console.log("Smoke");
    //             weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}10d@2x.png`;
    //             // document.querySelector("#icondiv1").src = "clear-sky.png";
    //             break;

    //             case 'Haze':
    //             console.log("Haze");
    //             weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}10d@2x.png`;
    //             // document.querySelector("#icondiv1").src = "clear-sky.png";
    //             break;

    //             case 'Dust':
    //             console.log("Dust");
    //             weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}10d@2x.png`
    //             // document.querySelector("#icondiv1").src = "clear-sky.png";
    //             break;

    //             case 'Fog':
    //             console.log("Fog");
    //             weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}10d@2x.png`;
    //             break;

    //             case 'Sand':
    //             console.log("Sand");
    //             weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}10d@2x.png`;
    //             break;
                
    //             case 'Ash':
    //             console.log("Ash");
    //             weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}10d@2x.png`;
    //             break;

    //             case 'Squall':
    //             console.log("Squall");
    //             weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}10d@2x.png`;
    //             break;

    //             case 'Tornado':
    //             console.log("Tornado");
    //             weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}10d@2x.png`;
    //             break;

    //             case 'Clouds':
    //             console.log("Clouds");
    //             weatherIcon.src = 'weather_12215476.png';
    //             element.src = "weather_12215476.png";
    //             document.querySelector("#icondiv1").src = "weather_12215476.png";
    //             console.log("All images are set");
    //             break;
        
    //         default:
    //             console.log("invalid weather")
    //             break;  
    //     }

     
}
 