
const restaurants = [
  {
    name: "Royal Spice",
    location: "Mysuru",
    price: 450,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600",
    description: "Indian food • Family dining"
  },
  {
    name: "The Food Palace",
    location: "Bengaluru",
    price: 650,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600",
    description: "Multi-cuisine • Premium dining"
  },
  {
    name: "Green Garden",
    location: "Mysuru",
    price: 350,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600",
    description: "Vegetarian • Garden restaurant"
  }
];

const hotels = [
  {
    name: "Grand Palace Hotel",
    location: "Mysuru",
    price: 1800,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
    description: "Deluxe room • Free Wi-Fi"
  },
  {
    name: "Royal Stay",
    location: "Bengaluru",
    price: 2500,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600",
    description: "Premium room • Swimming pool"
  },
  {
    name: "Comfort Inn",
    location: "Mysuru",
    price: 1200,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600",
    description: "Standard room • City centre"
  }
];

function displayPlaces(list, containerId, type) {
  const container = document.getElementById(containerId);

  container.innerHTML = "";

  list.forEach((place, index) => {
    container.innerHTML += `
      <div class="place-card">
        <img src="${place.image}" alt="${place.name}">
        <div class="card-info">
          <h3>${place.name}</h3>
          <p>📍 ${place.location}</p>
          <p>${place.description}</p>
          <div class="price">
            ₹${place.price} ${type === "Hotel" ? "/ night" : "/ person"}
          </div>
          <button class="book-btn"
            onclick="bookPlace('${type}', ${index}, '${place.name}')">
            Book Now
          </button>
        </div>
      </div>
    `;
  });
}

displayPlaces(restaurants, "restaurantList", "Restaurant");
displayPlaces(hotels, "hotelList", "Hotel");

function searchPlaces(query) {
  const value = (query || document.getElementById("searchInput").value)
    .toLowerCase().trim();

  if (!value) {
    displayPlaces(restaurants, "restaurantList", "Restaurant");
    displayPlaces(hotels, "hotelList", "Hotel");
    return;
  }

  const restaurantResults = restaurants.filter(place =>
    (place.name + " " + place.location + " " + place.description)
      .toLowerCase().includes(value)
  );

  const hotelResults = hotels.filter(place =>
    (place.name + " " + place.location + " " + place.description)
      .toLowerCase().includes(value)
  );

  displayPlaces(restaurantResults, "restaurantList", "Restaurant");
  displayPlaces(hotelResults, "hotelList", "Hotel");

  document.getElementById("restaurants").scrollIntoView({
    behavior: "smooth"
  });
}

function startVoiceSearch() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    document.getElementById("voiceStatus").textContent =
      "Voice search is not supported in this browser. Try Chrome.";
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.interimResults = false;

  document.getElementById("voiceStatus").textContent =
    "🎙 Listening... Speak now";

  recognition.onresult = function(event) {
    const spokenText = event.results[0][0].transcript;

    document.getElementById("searchInput").value = spokenText;
    document.getElementById("voiceStatus").textContent =
      "You said: " + spokenText;

    searchPlaces(spokenText);
  };

  recognition.onerror = function() {
    document.getElementById("voiceStatus").textContent =
      "Voice search failed. Please try again.";
  };

  recognition.onend = function() {
    document.getElementById("voiceBtn").textContent =
      "🎙 Start Voice Search";
  };

  recognition.start();

  document.getElementById("voiceBtn").textContent =
    "🎙 Listening...";
}

function bookPlace(type, index, name) {
  const place = type === "Hotel"
    ? hotels[index]
    : restaurants[index];

  const details = document.getElementById("bookingDetails");

  details.innerHTML = `
    <h3>${place.name}</h3>
    <p>Type: ${type}</p>
    <p>Location: ${place.location}</p>
    <p>Price: ₹${place.price}</p>
    <p>${type === "Hotel"
      ? "Price per night"
      : "Price per person"}</p>
    <br>
    <button class="book-btn" onclick="confirmBooking('${name}')">
      Confirm Booking
    </button>
  `;

  document.getElementById("booking").scrollIntoView({
    behavior: "smooth"
  });
}

function confirmBooking(name) {
  document.getElementById("bookingDetails").innerHTML = `
    <h3>Booking Request Created!</h3>
    <p>Selected place: ${name}</p>
    <p>This is a demo confirmation, not a real reservation.</p>
  `;
}

function showLogin() {
  alert("Login feature will be added in the next version.");
}
