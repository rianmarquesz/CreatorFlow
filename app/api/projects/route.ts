import { NextRequest, NextResponse } from "next/server";
import { createClient as createOpenAIClient } from "@/lib/openai/client";
import { createClient as createSupabaseClient } from "@/lib/supabase/server";
import type {
  ProjectRequestBody,
  ProjectResponse,
  AIResponse,
} from "@/types/project";

export async function POST(request: NextRequest) {
  try {
    const body: ProjectRequestBody = await request.json();

    // Validate required fields
    const { topic, niche, style, duration } = body;

    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return NextResponse.json(
        { error: "Field 'topic' is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    if (!niche || typeof niche !== "string" || niche.trim().length === 0) {
      return NextResponse.json(
        { error: "Field 'niche' is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    if (!style || typeof style !== "string" || style.trim().length === 0) {
      return NextResponse.json(
        { error: "Field 'style' is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    if (!duration || typeof duration !== "string" || duration.trim().length === 0) {
      return NextResponse.json(
        { error: "Field 'duration' is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    // Validate OpenAI API key
    if (!process.env.OPENAI_API_KEY) {
      console.error("OPENAI_API_KEY is not set");
      return NextResponse.json(
        { error: "OpenAI API key is not configured" },
        { status: 500 }
      );
    }

    // Validate Supabase environment variables
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error("Supabase environment variables are not set");
      return NextResponse.json(
        { error: "Database configuration error: Supabase credentials missing" },
        { status: 500 }
      );
    }

    // Validate Supabase URL format
    if (!supabaseUrl.startsWith("https://") || !supabaseUrl.includes(".supabase.co")) {
      console.error("Invalid Supabase URL format:", supabaseUrl);
      return NextResponse.json(
        { error: "Database configuration error: Invalid Supabase URL format. Should be: https://xxxxx.supabase.co" },
        { status: 500 }
      );
    }

    // Create OpenAI client
    const openai = createOpenAIClient();

    // Construct the prompt
    const prompt = `You are an expert YouTube content creator and scriptwriter. Generate a complete YouTube video script based on the following requirements:

Topic: ${topic.trim()}
Niche: ${niche.trim()}
Style: ${style.trim()}
Estimated Duration: ${duration.trim()}

Please create:

1. A compelling YouTube video title (max 60 characters, SEO-optimized, attention-grabbing)
2. A structured script with:
   - An engaging introduction (hook the viewer in the first 15 seconds)
   - Main sections (break down the content logically based on the duration)
   - A strong conclusion (call-to-action, summary, or next steps)
3. A SEO-optimized description (300-500 words) that includes:
   - A brief summary
   - Key points covered
   - Call-to-action
   - Relevant keywords
4. 10 relevant YouTube tags (comma-separated, SEO-focused)

Style Guidelines:
- Match the "${style.trim()}" style throughout
- Keep content appropriate for the "${niche.trim()}" niche
- Ensure the script fits within the "${duration.trim()}" duration
- Make it engaging, informative, and valuable for viewers

Return your response as a valid JSON object with this exact structure:
{
  "title": "Your video title here",
  "script": {
    "intro": "Introduction text here",
    "mainSections": [
      {
        "title": "Section 1 title",
        "content": "Section 1 content"
      },
      {
        "title": "Section 2 title",
        "content": "Section 2 content"
      }
    ],
    "conclusion": "Conclusion text here"
  },
  "description": "Full YouTube description here",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5", "tag6", "tag7", "tag8", "tag9", "tag10"]
}

Important: Return ONLY valid JSON, no additional text or markdown formatting.`;

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Note: Using gpt-4o-mini as gpt-4.1-mini doesn't exist. Adjust if needed.
      messages: [
        {
          role: "system",
          content:
            "You are an expert YouTube content creator. Always respond with valid JSON only, no markdown formatting.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    // Parse AI response
    const aiContent = completion.choices[0]?.message?.content;

    if (!aiContent) {
      throw new Error("No content received from OpenAI");
    }

    let aiResponse: AIResponse;
    try {
      aiResponse = JSON.parse(aiContent);
    } catch (parseError) {
      console.error("Failed to parse AI response:", parseError);
      console.error("AI response content:", aiContent);
      throw new Error("Invalid JSON response from AI");
    }

    // Validate AI response structure
    if (
      !aiResponse.title ||
      !aiResponse.script ||
      !aiResponse.description ||
      !Array.isArray(aiResponse.tags)
    ) {
      throw new Error("Invalid structure in AI response");
    }

    // Format script as a single string
    const scriptParts: string[] = [];
    scriptParts.push(aiResponse.script.intro);
    
    if (aiResponse.script.mainSections && Array.isArray(aiResponse.script.mainSections)) {
      aiResponse.script.mainSections.forEach((section) => {
        scriptParts.push(`\n\n${section.title}\n${section.content}`);
      });
    }
    
    scriptParts.push(`\n\n${aiResponse.script.conclusion}`);
    const formattedScript = scriptParts.join("");

    // Create Supabase client
    const supabase = await createSupabaseClient();

    // Prepare project data for database
    const projectData = {
      topic: topic.trim(),
      niche: niche.trim(),
      style: style.trim(),
      duration: duration.trim(),
      title: aiResponse.title,
      script: formattedScript,
      description: aiResponse.description,
      tags: aiResponse.tags.slice(0, 10), // Ensure max 10 tags
      status: "completed",
    };

    // Insert project into Supabase
    const { data: insertedProject, error: insertError } = await supabase
      .from("projects")
      .insert(projectData)
      .select()
      .single();

    if (insertError) {
      console.error("Error inserting project into Supabase:", insertError);
      return NextResponse.json(
        { error: "Failed to save project to database" },
        { status: 500 }
      );
    }

    if (!insertedProject) {
      return NextResponse.json(
        { error: "Failed to create project" },
        { status: 500 }
      );
    }

    // Build response
    const response: ProjectResponse = {
      id: insertedProject.id,
      topic: insertedProject.topic,
      niche: insertedProject.niche,
      style: insertedProject.style,
      duration: insertedProject.duration,
      title: insertedProject.title,
      script: insertedProject.script,
      description: insertedProject.description,
      tags: insertedProject.tags,
      status: insertedProject.status,
      created_at: insertedProject.created_at,
      updated_at: insertedProject.updated_at,
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    // Handle JSON parsing errors
    if (error instanceof SyntaxError || error instanceof TypeError) {
      return NextResponse.json(
        { error: "Invalid JSON in request body" },
        { status: 400 }
      );
    }

    // Handle OpenAI API errors
    if (error instanceof Error) {
      if (error.message.includes("API key")) {
        return NextResponse.json(
          { error: "OpenAI API configuration error" },
          { status: 500 }
        );
      }

      if (error.message.includes("rate limit")) {
        return NextResponse.json(
          { error: "OpenAI API rate limit exceeded. Please try again later." },
          { status: 429 }
        );
      }

      console.error("Error processing project creation:", error);
      return NextResponse.json(
        { error: error.message || "Failed to generate content" },
        { status: 500 }
      );
    }

    // Handle other errors
    console.error("Unexpected error processing project creation:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
