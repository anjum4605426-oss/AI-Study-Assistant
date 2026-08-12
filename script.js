function generateContent() {

    const topic = document.getElementById("topicInput").value.trim();

    if (topic === "") {
        alert("Please enter a topic.");
        return;
    }

    document.getElementById("loading").style.display = "block";
    document.getElementById("result").style.display = "none";

    setTimeout(function () {

        document.getElementById("explanation").innerText =
            topic + " is an important topic that can be learned step by step. " +
            "Artificial Intelligence can help students understand " +
            "complex concepts by providing simple explanations and examples.";

        document.getElementById("summary").innerText =
            "The main idea of " + topic +
            " can be understood by breaking the topic into smaller concepts " +
            "and studying them one by one.";

        document.getElementById("points").innerText =
            "• Understand the basic definition of " + topic + "\n" +
            "• Learn its main concepts\n" +
            "• Study real-world applications\n" +
            "• Practice with examples\n" +
            "• Review the topic regularly";

        document.getElementById("quiz").innerText =
            "1. What is " + topic + "?\n" +
            "2. What are the main concepts related to " + topic + "?\n" +
            "3. Where is " + topic + " used?\n" +
            "4. What are some real-world examples of " + topic + "?";

        document.getElementById("loading").style.display = "none";
        document.getElementById("result").style.display = "block";

    }, 1000);
}