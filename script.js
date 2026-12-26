// 1. n8n Production Webhook URL


const WEBHOOK_URL = "https://venuuuuu.app.n8n.cloud/webhook/student-query";

const form = document.getElementById("questionForm");

const statusBox = document.getElementById("status");

const answerBox = document.getElementById("answerBox");

const answerElement = document.getElementById("answer");

const submitButton = document.getElementById("submitButton");


// 3. Handle form submission

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Get student details

    const studentName = document
        .getElementById("studentName")
        .value.trim();

    const question = document
        .getElementById("question")
        .value.trim();


    // 4. Validate inputs

    if (!studentName || !question) {

        statusBox.textContent = "Please fill in all fields.";

        return;

    }


    // 5. Show loading message

    submitButton.disabled = true;

    submitButton.textContent = "Generating Answer...";

    statusBox.textContent =
        "Please wait while AI prepares your answer.";

    answerBox.style.display = "none";

    answerElement.textContent = "";


    try {

        // 6. Send data to n8n Webhook

        const response = await fetch(WEBHOOK_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                studentName: studentName,

                question: question

            })

        });


        // 7. Read response from n8n

        const responseText = await response.text();

        let data;

        try {

            data = JSON.parse(responseText);

        } catch {

            throw new Error(
                "Invalid response received from n8n."
            );

        }


        // 8. Check HTTP response

        if (!response.ok) {

            throw new Error(
                data.message || "Server error: " + response.status
            );

        }


        // 9. Get AI-generated answer

        const aiAnswer = data.answer;


        if (!aiAnswer) {

            throw new Error(
                "AI response was not received. Check your n8n response configuration."
            );

        }


        // 10. Display answer on webpage

        answerElement.textContent = aiAnswer;

        answerBox.style.display = "block";

        statusBox.textContent = "Your answer is ready!";


    } catch (error) {

        // 11. Handle errors

        console.error("Error:", error);

        statusBox.textContent =
            "Something went wrong: " + error.message;


    } finally {

        // 12. Enable button again

        submitButton.disabled = false;

        submitButton.textContent = "Submit Question";

    }

});