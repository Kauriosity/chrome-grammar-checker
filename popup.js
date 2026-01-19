// Added the sample NLP custom rules for this extension.
// Used an external API integration(LanguageTool)
// Another option can be training our own NLP collab file using the advance techniques like bert.
function runRuleBasedNLP(text) {
    let issues = [];

    //Rule 1: Starting of the sentence should be from a captial letter.
    if (text.length > 0 && text[0] === text[0].toLowerCase()) {
        issues.push("Sentence should start with a capital letter.");
    }

    // Rule 2: If yesterday is detected in the sentence then it should be used with the present tense.
    if (text.toLowerCase().includes("yesterday")) {
        if (text.match(/\b(go|eat|play|run|walk)\b/i)) {
            issues.push("Past time reference detected with present tense verb.");
        }
    }

    // Rule 3: She/He + verb without 's'
    if (text.match(/\b(She|He)\s+(go|eat|play|run|walk)\b/)) {
        issues.push("Possible subject-verb agreement error (missing 's').");
    }

    return issues;
}



document.getElementById("checkBtn").addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.sendMessage(
            tabs[0].id,
            { action: "getText" },
            async (response) => {

                let resultDiv = document.getElementById("result");

                if (!response || !response.text) {
                    resultDiv.innerText = "Please click inside a text box first.";
                    return;
                }

                resultDiv.innerText = "Checking grammar...";
                // Running the sample NLP checks.
                let ruleIssues = runRuleBasedNLP(response.text);

                let outputText = "";

                // Showing the rule-based NLP results
                if (ruleIssues.length > 0) {
                    outputText += "Rule-based NLP issues:\n";
                    ruleIssues.forEach((issue, i) => {
                        outputText += `${i + 1}. ${issue}\n`;
                    });
                    outputText += "\n";
                }

                //Used an external API integration (Language tool)
                let apiResponse = await fetch(
                    "https://api.languagetool.org/v2/check",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/x-www-form-urlencoded"
                        },
                        body:
                            "text=" +
                            encodeURIComponent(response.text) +
                            "&language=en-US"
                    }
                );

                let data = await apiResponse.json();

                if (data.matches.length === 0 && ruleIssues.length === 0) {
                    resultDiv.innerText = "No errors found 🎉";
                } else {
                    let apiOutput = "";

                    data.matches.slice(0, 5).forEach((err, index) => {
                        apiOutput += `${index + 1}. ${err.message}\n`;
                    });

                    resultDiv.innerText = outputText + "API-based issues:\n" + apiOutput;
                }

            
            }
            
    );
});
});

