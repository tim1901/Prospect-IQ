import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export default async (req, context) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const { service, company, industry } = await req.json();

    if (!service || !company) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400 }
      );
    }

    // Call Claude to analyze the company
    const analysisPrompt = `You are a business analyst. Based on your knowledge, analyze if the company "${company}"${industry ? ` in the ${industry} industry` : ""} would need this service: "${service}".

Respond ONLY with valid JSON (no markdown, no code blocks) in this exact format:
{
  "fitScore": <number 0-100>,
  "fitInterpretation": "<brief interpretation of the score>",
  "problems": [
    {
      "title": "<problem title>",
      "description": "<detailed explanation>",
      "sources": ["<possible indicator or data point>", "..."],
      "confidence": <number 0-100>
    }
  ],
  "competitorAlert": "<mention if they're likely using competitors, or null>",
  "suggestedOutreach": "<personalized outreach message based on detected problems>"
}

Consider:
1. What are the company's known pain points?
2. Does the service directly address those?
3. Are there similar solutions the company might already use?
4. What would be the most compelling angle to pitch?
5. What problems is the company likely experiencing based on their industry/size?`;

    const response = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 1500,
      messages: [
        {
          role: "user",
          content: analysisPrompt,
        },
      ],
    });

    // Extract the text response
    const analysisText =
      response.content[0].type === "text" ? response.content[0].text : "";

    // Parse JSON response
    let analysis;
    try {
      analysis = JSON.parse(analysisText);
    } catch (e) {
      console.error("Failed to parse response:", analysisText);
      return new Response(
        JSON.stringify({
          error: "Failed to parse analysis response",
          raw: analysisText,
        }),
        { status: 500 }
      );
    }

    return new Response(JSON.stringify(analysis), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Analysis error:", error);
    return new Response(
      JSON.stringify({
        error: error.message || "Internal server error",
      }),
      { status: 500 }
    );
  }
};
