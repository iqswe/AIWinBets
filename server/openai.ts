import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface MatchPredictionInput {
  homeTeam: string;
  awayTeam: string;
  league: string;
  homeForm?: string[];
  awayForm?: string[];
  homeStats?: {
    wins: number;
    draws: number;
    losses: number;
    goalsFor: number;
    goalsAgainst: number;
  };
  awayStats?: {
    wins: number;
    draws: number;
    losses: number;
    goalsFor: number;
    goalsAgainst: number;
  };
}

interface PredictionResult {
  homeWinProbability: number;
  drawProbability: number;
  awayWinProbability: number;
  confidence: "high" | "medium" | "low";
  aiInsight: string;
  predictedScore: string;
}

export async function generateMatchPrediction(
  input: MatchPredictionInput
): Promise<PredictionResult> {
  try {
    const prompt = `You are an expert football (soccer) prediction AI. Analyze the following match and provide a detailed prediction.

Match Details:
- Home Team: ${input.homeTeam}
- Away Team: ${input.awayTeam}
- League: ${input.league}

${input.homeForm ? `Home Team Recent Form (Last 5 matches): ${input.homeForm.join(", ")}` : ""}
${input.awayForm ? `Away Team Recent Form (Last 5 matches): ${input.awayForm.join(", ")}` : ""}

${
  input.homeStats
    ? `Home Team Statistics:
- Wins: ${input.homeStats.wins}
- Draws: ${input.homeStats.draws}
- Losses: ${input.homeStats.losses}
- Goals Scored: ${input.homeStats.goalsFor}
- Goals Conceded: ${input.homeStats.goalsAgainst}
`
    : ""
}

${
  input.awayStats
    ? `Away Team Statistics:
- Wins: ${input.awayStats.wins}
- Draws: ${input.awayStats.draws}
- Losses: ${input.awayStats.losses}
- Goals Scored: ${input.awayStats.goalsFor}
- Goals Conceded: ${input.awayStats.goalsAgainst}
`
    : ""
}

Based on this data, provide:
1. Win probability for home team (0-100)
2. Draw probability (0-100)
3. Win probability for away team (0-100)
4. Confidence level: "high", "medium", or "low"
5. A brief insight/analysis (2-3 sentences in Arabic)
6. Predicted final score (format: "X-Y")

Respond with JSON in this exact format:
{
  "homeWinProbability": number,
  "drawProbability": number,
  "awayWinProbability": number,
  "confidence": "high" | "medium" | "low",
  "aiInsight": "string in Arabic",
  "predictedScore": "X-Y"
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content:
            "You are an expert football prediction AI that analyzes match data and provides accurate predictions. Always respond in valid JSON format. Provide insights in Arabic language.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 1024,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");

    // Validate and normalize probabilities
    const total =
      (result.homeWinProbability || 0) +
      (result.drawProbability || 0) +
      (result.awayWinProbability || 0);

    if (total === 0) {
      throw new Error("Invalid probabilities from AI");
    }

    // Normalize to 100%
    const normalized = {
      homeWinProbability: Math.round((result.homeWinProbability / total) * 100),
      drawProbability: Math.round((result.drawProbability / total) * 100),
      awayWinProbability: Math.round((result.awayWinProbability / total) * 100),
      confidence: result.confidence || "medium",
      aiInsight: result.aiInsight || "تحليل متوازن للمباراة بناءً على البيانات المتاحة",
      predictedScore: result.predictedScore || "2-1",
    };

    return normalized as PredictionResult;
  } catch (error) {
    console.error("Error generating match prediction:", error);
    // Fallback prediction
    return {
      homeWinProbability: 40,
      drawProbability: 30,
      awayWinProbability: 30,
      confidence: "medium",
      aiInsight: "تحليل تلقائي: المباراة متوازنة بناءً على البيانات المتاحة",
      predictedScore: "1-1",
    };
  }
}
