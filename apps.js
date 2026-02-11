        const Base_URL = "https://2024-03-06.currency-api.pages.dev/v1/currencies";

        const dropdowns = document.querySelectorAll(".dropdown select");
        const btn = document.querySelector("form button");

        const fromCurr = document.querySelector(".from select");
        const toCurr = document.querySelector(".to select");

        const msg = document.querySelector(".msg");

        // Populate currency options
        for (let select of dropdowns) {
            for (let currCode in countryList) {
                let newOption = document.createElement("option");
                newOption.innerText = currCode;
                newOption.value = currCode;

                if (select.name === "from" && currCode === "USD") {
                    newOption.selected = "selected";
                }
                if (select.name === "to" && currCode === "NPR") {
                    newOption.selected = "selected";
                }

                select.append(newOption);
            }

            select.addEventListener("change", (e) => {
                updateFlag(e.target);
            });
        }

        // Update country flag
        const updateFlag = (element) => {
            let currCode = element.value;
            let countryCode = countryList[currCode];
            let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
            element.parentElement.querySelector("img").src = newSrc;
        };

        // Convert currency
        btn.addEventListener("click", async (evt) => {
            evt.preventDefault();

            let amount = document.querySelector(".amount input");
            let amtVal = amount.value;

            if (amtVal === "" || amtVal < 1) {
                amtVal = 1;
                amount.value = "1";
            }
                const URL = `${Base_URL}/${fromCurr.value.toLowerCase()}.json`;

            let response = await fetch(URL);
            let data = await response.json();

            let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
            let finalAmount = (amtVal * rate);

             msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
        });