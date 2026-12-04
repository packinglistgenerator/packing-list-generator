/* Packing List Generator — checklist logic (no backend, all client-side) */

var ITEMS = {
  documents: ["Passport / ID card", "Flight / train tickets", "Hotel booking confirmation", "Travel insurance documents", "Credit / debit cards", "Cash in local currency", "Emergency contact list"],
  essentials: ["Phone charger", "Power bank", "Travel adapter", "Sunglasses", "Reusable water bottle", "Snacks for the journey", "Travel pillow", "Earplugs / headphones"],
  clothing: ["T-shirts / tops", "Trousers / shorts", "Underwear", "Socks", "Comfortable walking shoes", "Sleepwear", "Light jacket or sweater", "Rain jacket"],
  toiletries: ["Toothbrush and toothpaste", "Shampoo and conditioner", "Deodorant", "Sunscreen", "Lip balm", "Medications", "Hand sanitizer", "Wet wipes"],
  tech: ["Phone", "Laptop / tablet", "Camera", "Charging cables", "Earbuds"],
  beach: ["Swimsuit", "Beach towel", "Flip-flops", "Beach bag", "Waterproof phone pouch", "Snorkel gear", "After-sun lotion", "Hat / cap"],
  business: ["Formal shirts / blouses", "Blazer or suit", "Dress shoes", "Tie / accessories", "Laptop and charger", "Business cards", "Notebook and pen", "Wrinkle-release spray"],
  hiking: ["Hiking boots", "Moisture-wicking socks", "Backpack", "Trekking poles", "Water bottle / hydration pack", "Trail snacks", "First-aid kit", "Headlamp", "Bug spray", "Map / GPS device"],
  winter: ["Heavy coat", "Thermal underwear", "Gloves", "Scarf", "Warm hat / beanie", "Snow boots", "Hand warmers", "Lip balm with SPF"],
  family: ["Snacks for kids", "Entertainment (books / tablet)", "Change of clothes for kids", "Diapers / wipes (if needed)", "Kids' medicines", "Favourite toy or comfort item", "Stroller / carrier"],
  backpacking: ["Packing cubes", "Lightweight towel", "Padlock for hostel locker", "Laundry bag", "Dry bag", "Multi-purpose soap", "Travel clothesline", "Earplugs for dorms"],
  roadtrip: ["Car charger", "Paper maps / offline navigation", "Cooler bag", "Trash bags", "Tire pressure gauge", "Jumper cables", "Blanket", "Playlist / audiobooks"],
  cruise: ["Formal outfit for dinner", "Motion sickness tablets", "Binoculars", "Day bag for excursions", "Swimwear", "Sunscreen", "Lanyard for cruise card", "Waterproof bag"]
};

var TYPE_LABELS = {
  beach: "Beach Trip", business: "Business Trip", hiking: "Hiking Trip",
  winter: "Winter Trip", family: "Family Vacation", backpacking: "Backpacking Trip",
  roadtrip: "Road Trip", cruise: "Cruise"
};

function clothingForDays(days) {
  var n = Math.max(1, Math.min(days, 14));
  return n + " x T-shirts / tops (one per day)";
}

function buildList() {
  var dest = document.getElementById("destination").value.trim();
  var days = parseInt(document.getElementById("days").value, 10) || 3;
  var type = document.getElementById("trip-type").value;
  var out = document.getElementById("checklist-output");
  var title = document.getElementById("list-title");
  var cats = document.getElementById("list-categories");
  var count = document.getElementById("list-count");

  title.textContent = "Your " + TYPE_LABELS[type] + " Packing List" + (dest ? " — " + dest : "");
  cats.innerHTML = "";

  var sections = [
    ["Documents", ITEMS.documents],
    ["Essentials", ITEMS.essentials],
    ["Clothing (" + days + " day" + (days > 1 ? "s" : "") + ")", ITEMS.clothing],
    ["Toiletries", ITEMS.toiletries],
    ["Tech", ITEMS.tech],
    [TYPE_LABELS[type] + " Extras", ITEMS[type] || []]
  ];

  var total = 0;
  sections.forEach(function (sec) {
    var div = document.createElement("div");
    div.className = "cat";
    var h = document.createElement("h4");
    h.textContent = sec[0];
    div.appendChild(h);
    sec[1].forEach(function (item) {
      var label = document.createElement("label");
      label.className = "check-item";
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.addEventListener("change", function () {
        label.classList.toggle("done", cb.checked);
        updateProgress();
      });
      var span = document.createElement("span");
      span.textContent = item;
      label.appendChild(cb);
      label.appendChild(span);
      div.appendChild(label);
      total++;
    });
    cats.appendChild(div);
  });

  // Adjust the clothing quantity hint for longer trips
  count.textContent = total + " items to pack";
  out.classList.add("show");
  updateProgress();
  out.scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateProgress() {
  var boxes = document.querySelectorAll("#list-categories input[type=checkbox]");
  var checked = document.querySelectorAll("#list-categories input[type=checkbox]:checked").length;
  var pct = boxes.length ? Math.round((checked / boxes.length) * 100) : 0;
  document.getElementById("progress-fill").style.width = pct + "%";
  document.getElementById("progress-text").textContent = checked + " of " + boxes.length + " packed (" + pct + "%)";
}

function resetList() {
  document.querySelectorAll("#list-categories input[type=checkbox]").forEach(function (cb) {
    cb.checked = false;
    cb.closest(".check-item").classList.remove("done");
  });
  updateProgress();
}

/* Pre-built list on cluster pages: same check behaviour, no form needed */
document.addEventListener("DOMContentLoaded", function () {
  var prebuilt = document.querySelectorAll(".prebuilt input[type=checkbox]");
  prebuilt.forEach(function (cb) {
    cb.addEventListener("change", function () {
      cb.closest(".check-item").classList.toggle("done", cb.checked);
    });
  });
});
