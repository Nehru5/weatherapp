let button = document.getElementById("btn")
let result = document.getElementById("result")

button.addEventListener("click",()=>{
  let city = document.getElementById("getWeather").value
  let api_key = "340677cb6d7066e64bdaa44b46a6f727"
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`

  fetch(url)
  .then(x=>x.json())
  .then(y=>{
    if(y.cod!="200"){
      alert("City not found")
    }else{
        result.innerText =`Name: ${y.name}, ${y.sys.country}, Temp: ${y.main.temp}`
    }
  })
  .catch(err=>console.log(err))
})