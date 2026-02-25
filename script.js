async function downloadVideo(){

const link = document.getElementById("linkInput").value;

const loader = document.getElementById("loader");

const result = document.getElementById("result");

if(link === ""){

result.innerHTML = "Please enter link";
return;

}

loader.classList.remove("hidden");

result.innerHTML = "";

try{

// Demo API (you can replace with real API)

const api = "https://tikwm.com/api/?url=" + encodeURIComponent(link);

const response = await fetch(api);

const data = await response.json();

loader.classList.add("hidden");

if(data.data){

result.innerHTML = `

<a href="${data.data.play}" download>

<button>Click here to download video</button>

</a>

`;

}

else{

result.innerHTML = "Failed to fetch video";

}

}

catch(error){

loader.classList.add("hidden");

result.innerHTML = "Error occurred";

}

}