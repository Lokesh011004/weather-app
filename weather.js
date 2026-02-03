const wf=document.querySelector(".wf");
const ip=document.querySelector(".ip");
const card=document.querySelector(".card");

const apikey="6b59653611650ba0435c3247d01d01a6";

wf.addEventListener("submit", async (event)=>{
    event.preventDefault();

    const city=ip.value;

    if(city){
        try{
            const data=await getweatherData(city);
            displayweatherInfo(data);
        }catch(error){
            displayError("City not found");
        }
    }else{
        displayError("Please enter a city");
    }
});

async function getweatherData(city){
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
    const response=await fetch(url);

    if(!response.ok){
        throw new Error("Error");
    }
    return await response.json();
}

function displayweatherInfo(data){
    const {name,main:{temp,humidity},weather:[{description,id}]}=data;

    card.textContent="";
    card.style.display="flex";

    const city=document.createElement("h1");
    const temperature=document.createElement("p");
    const hum=document.createElement("p");
    const desc=document.createElement("p");
    const emoji=document.createElement("p");

    city.textContent=name;
    temperature.textContent=`${(temp-273.15).toFixed(1)} °C`;
    hum.textContent=`Humidity: ${humidity}%`;
    desc.textContent=description;
    emoji.textContent=getweatherEmoji(id);

    city.className="cd";
    temperature.className="temp";
    hum.className="hum";
    desc.className="des";
    emoji.className="emoji";

    card.append(city,temperature,hum,desc,emoji);
}

function getweatherEmoji(id){
    if(id>=200 && id<300) return "⛈️";
    if(id>=300 && id<400) return "🌦️";
    if(id>=500 && id<600) return "🌧️";
    if(id>=600 && id<700) return "❄️";
    if(id>=700 && id<800) return "🌫️";
    if(id===800) return "☀️";
    return "☁️";
}

function displayError(msg){
    card.textContent="";
    card.style.display="flex";

    const p=document.createElement("p");
    p.textContent=msg;
    p.className="error";

    card.appendChild(p);
}