// =====================================
// AI NATURE GUIDE - JAVASCRIPT
// =====================================


// 1. Get the HTML elements we need

const natureForm = document.getElementById("nature-form");
const categoryInput = document.getElementById("category");
const descriptionInput = document.getElementById("description");
const identifyButton = document.getElementById("identify-btn");
const resultsSection = document.getElementById("results");
const resultContent = document.getElementById("result-content");


// 2. Listen for form submission

natureForm.addEventListener("submit", async function (event) {

    // Stop the browser from reloading the page
    event.preventDefault();

    // Read the user's input
    const category = categoryInput.value;
    const description = descriptionInput.value.trim();

    // Check that the description is not empty
    if (description.length < 5) {
        alert("Please provide a more detailed description.");
        return;
    }

    // 3. Show the results area and loading message

    resultsSection.hidden = false;

    resultContent.textContent =
        "🌿 Examining your nature discovery...";

    identifyButton.disabled = true;
    identifyButton.textContent = "Please wait...";

    try {

        // 4. Send the observation to our Flask backend

        const response = await fetch("/identify", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                category: category,
                description: description
            })
        });

        // Convert the server response into JavaScript data
        const data = await response.json();

        // Check whether the request succeeded
        if (!response.ok) {
            throw new Error(
                data.error || "Something went wrong."
            );
        }

        // 5. Display the response safely

        resultContent.replaceChildren();

        const resultHeading = document.createElement("h3");
        resultHeading.textContent =
            data.title || "Identification Suggestions";

        const resultText = document.createElement("p");
        resultText.textContent =
            data.result || "No identification details were returned.";

        const disclaimer = document.createElement("p");
        disclaimer.className = "hint";
        disclaimer.textContent =
            "AI suggestions may be inaccurate. Verify important findings with a reliable source.";

        resultContent.append(
            resultHeading,
            resultText,
            disclaimer
        );

    } catch (error) {

        // 6. Handle connection or server errors

        resultContent.textContent =
            "We couldn't identify your discovery yet. " +
            "Please check that the Flask backend is running and try again.";

        console.error("Identification error:", error);

    } finally {

        // 7. Restore the button

        identifyButton.disabled = false;
        identifyButton.innerHTML =
            'Identify with AI <span>→</span>';

    }

});