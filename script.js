const destinations = {
    japan: [
      {name: "Tokyo", img: "images/tokyo.jpg"},
      {name: "Kyoto", img: "images/kyoto.jpg"}
    ],
    italy: [
      {name: "Rome", img: "images/rome.jpg"},
      {name: "Venice", img: "images/venice.jpg"}
    ]
  };
  
  document.getElementById("country-select").addEventListener("change", function() {
    const country = this.value;
    const container = document.getElementById("country-destinations");
    container.innerHTML = "";
    if (country && destinations[country]) {
      destinations[country].forEach(d => {
        const div = document.createElement("div");
        div.classList.add("destination");
        div.innerHTML = `<img src="${d.img}" alt="${d.name}"><h3>${d.name}</h3>`;
        container.appendChild(div);
      });
    }
  });
  