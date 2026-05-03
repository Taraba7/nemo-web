fetch("data/data.json")
    .then(response => response.json())
    .then(data => {

        // =====================
        // TRIPS (ZÁJAZDY)
        // =====================
        let tripTable = document.getElementById("tripTable");

        if (tripTable) {
            data.trips.forEach(trip => {

                let row = tripTable.insertRow();

                let destination = row.insertCell(0);
                let date = row.insertCell(1);
                let price = row.insertCell(2);
                let level = row.insertCell(3);

                destination.textContent = trip.destination;
                date.textContent = trip.details.date;
                price.textContent = trip.details.info.price + " €";
                level.textContent = trip.details.info.level;
            });
        }

        // =====================
        // RENTAL (POZICOVNA)
        // =====================
        let rentalTable = document.getElementById("rentalTable");

        if (rentalTable) {

            data.rental.forEach(category => {

                // riadok s kategoriou (nadpis)
                let categoryRow = document.createElement("tr");

                categoryRow.innerHTML = `
                <td colspan="5" style="font-weight:bold; background:#f2f2f2;">
                    ${category.category}
                </td>
            `;

                rentalTable.appendChild(categoryRow);

                // jednotlive položky
                category.items.forEach(item => {

                    let row = rentalTable.insertRow();

                    let name = row.insertCell(0);
                    let day = row.insertCell(1);
                    let weekend = row.insertCell(2);
                    let week = row.insertCell(3);
                    let deposit = row.insertCell(4);

                    name.textContent = item.name;
                    day.textContent = item.day + " €";
                    weekend.textContent = item.weekend + " €";
                    week.textContent = item.week + " €";
                    deposit.textContent = item.deposit + " €";

                });

            });
        }

    })
    .catch(error => console.log("Error:", error));