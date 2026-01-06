const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

let cryptoData = [];

function fetchDataThen() {
  fetch(API_URL)
    .then((response) => response.json())
    .then((data) => {
      cryptoData = data;
      renderTable(cryptoData);
    })
    .catch((error) => console.error("Error:", error));
}


async function fetchDataAsync() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    cryptoData = data;
    renderTable(cryptoData);
  } catch (error) {
    console.error("Error:", error);
  }
}


function renderTable(data) {
  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  data.forEach((coin) => {
    const row = `
      <tr>
        <td><img src="${coin.image}" alt="${coin.name}" /></td>
        <td>${coin.name}</td>
        <td>${coin.symbol.toUpperCase()}</td>
        <td>$${coin.current_price}</td>
        <td>$${coin.total_volume.toLocaleString()}</td>
        <td>$${coin.market_cap.toLocaleString()}</td>
        <td class="${coin.price_change_percentage_24h >= 0 ? "green" : "red"}">${coin.price_change_percentage_24h?.toFixed(2)}%</td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}


document.getElementById("searchInput").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const filteredData = cryptoData.filter(
    (coin) =>
      coin.name.toLowerCase().includes(value) ||
      coin.symbol.toLowerCase().includes(value)
  );

  renderTable(filteredData);
});


function sortByMarketCap() {
  const sorted = [...cryptoData].sort(
    (a, b) => b.market_cap - a.market_cap
  );
  renderTable(sorted);
}

function sortByPercentage() {
  const sorted = [...cryptoData].sort(
    (a, b) =>
      b.price_change_percentage_24h - a.price_change_percentage_24h
  );
  renderTable(sorted);
}


fetchDataThen();

