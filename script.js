let apikey="fc50b3ca0712cdbf1651f65c96191c25"
let apiurl="https://api.openweathermap.org/data/2.5/weather?&units=metric&q="

let searchbox=document.querySelector(".search input")
let searcbtn=document.querySelector(".search button")

let weathericon=document.querySelector(".weather-icon")

async function checkweather(city) {

    let response= await fetch(apiurl + city + `&appid=${apikey}`)

    if(response.status==404){
        document.querySelector(".error").style.display="block"
        document.querySelector(".weather").style.display="none"
    }
    else{

        
            let data=await response.json()
           
        
            document.querySelector(".city").innerHTML=data.name
            document.querySelector(".temp").innerHTML=  Math.round(data.main.temp)  + "°C"
            document.querySelector(".humidity").innerHTML=data.main.humidity + "%"
            document.querySelector(".wind").innerHTML=data.wind.speed + " km/h"
        
            if(data.weather[0].main=="Clouds"){
               weathericon.src= "images/clouds.png"
            }
           else if(data.weather[0].main=="Clear"){
               weathericon.src= "images/clear.png"
            }
          else  if(data.weather[0].main=="Rain"){
               weathericon.src= "images/rain.png"
            }
          else  if(data.weather[0].main=="Drizzle"){
               weathericon.src= "images/drizzle.png"
            }
           else if(data.weather[0].main=="Mist"){
               weathericon.src= "images/mist.png"
            }
           else if(data.weather[0].main=="Snow"){
               weathericon.src= "images/snow.png"
            }
         
           
        
            document.querySelector(".weather").style.display="block"
            document.querySelector(".error").style.display="none"

    }
    


}


searcbtn.addEventListener("click",()=>{
    checkweather(searchbox.value)
})


checkweather()


