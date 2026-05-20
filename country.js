const countryName = new URLSearchParams(location.search).get("name");
let coutryimg = document.querySelector(".srcc");
let coutryshownanme = document.querySelector(".countytextcont h1");
let nativename = document.querySelector(".nativename");
const nativeName = document.querySelector(".nativename");
const populationName = document.querySelector(".populationname");
const regionName = document.querySelector(".Regionname");
const subRegionName = document.querySelector(".Subrgioname");
const capitalName = document.querySelector(".captialname");
const topLevelDomain = document.querySelector(".top");
const currency = document.querySelector(".currency");
const language = document.querySelector(".language");
const borderct=document.querySelector(".bordercountry")
const region=document.querySelector(".filter-by-region")
let theme=document.querySelector(".themechanger")



fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
  .then((res) => res.json())
  .then(([country]) => {
    coutryimg.src = country.flags.svg;
    coutryshownanme.innerText = country.name.common;
    console.log(country);
    if (country.name.nativename) {
      nativename.innerText = Object.values(coutryimg.name.nativeName)[0].common;
    } else {
      nativename.innerText = country.name.common;
    }
    populationName.innerText = country.population;
    regionName.innerText = country.region;
    subRegionName.innerText = country.subregion;
    if(country.capital){
    capitalName.innerText = country.capital.join(", ")
    }
    if(country.currencies){
    currency.innerText = Object.values(country.currencies)[0].symbol;
    }
    language.innerText = Object.values(country.languages).join(", ");
    topLevelDomain.innerText = country.tld.join(", ");
    if(country.borders){
     country.borders.forEach((brd)=>{
     fetch(`  https://restcountries.com/v3.1/alpha/${brd}`)
     .then((res)=> res.json())
     .then(([borderdata])=>{
          let anchorele=  document.createElement("a")
          anchorele.innerText=borderdata.name.common
          anchorele.href=`country.html?name=${borderdata.name.common}`
          console.log(anchorele)
          borderct.append(anchorele)
     })
    })
    }
  });
 const blackbutton = document.querySelector(".blackbtn")

blackbutton.addEventListener("click",(e)=>{
    e.preventDefault()
    history.back()
})

