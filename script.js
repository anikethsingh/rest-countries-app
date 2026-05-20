let box = document.querySelector(".containerss");
const region = document.querySelector(".filter-by-region");
let search=document.querySelector(".searchcountry")
let theme=document.querySelector(".themechanger")

let allcountry;
fetch(
  "https://restcountries.com/v3.1/all?fields=name,flags,capital,cca3,population,region,maps",
)
  .then((res) => {
    return res.json();
  })
  .then((data) => {
    Counryrender(data)
    allcountry=data
  });
region.addEventListener("change", (e) => {

   box.innerHTML = ""

   fetch(`https://restcountries.com/v3.1/region/${region.value}`)

   .then((res)=>res.json())

   .then((data)=>{
    Counryrender(data)
    allcountry=data

   })

})
function Counryrender(data){
  data.forEach((country) => {
      console.log(country.currencies);
      let carda = document.createElement("a");
      carda.classList.add("card");
      carda.href = `country.html?name=${country.name.common}`;
      carda.innerHTML = ` <img src="${country.flags.svg}">

        <div class="card-content">

            <h2>${country.name.common}</h2>

            <p><b>Population:</b>${country.population}</p>

            <p><b>Region:</b>${country.region}</p>

            <p><b>Capital:</b>${country.capital?.[0]}</p>

        </div>`;
      box.append(carda);
    });

}
search.addEventListener("input",(e)=>{

   const filteredcountry = allcountry.filter((countryi)=>{

      return countryi.name.common
      .toLowerCase()
      .includes(e.target.value.toLowerCase())

   })

   box.innerHTML = ""

   Counryrender(filteredcountry)

})
theme.addEventListener('click', () => {

   document.body.classList.toggle('dark')

   if(document.body.classList.contains('dark')){

      theme.innerHTML =
      '<i class="fa-solid fa-sun"></i>&nbsp;&nbsp;Light Mode'

   }else{

      theme.innerHTML =
      '<i class="fa-solid fa-moon"></i>&nbsp;&nbsp;Dark Mode'

   }

})