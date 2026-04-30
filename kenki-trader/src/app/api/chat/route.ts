import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Anthropic from "@anthropic-ai/sdk";
import { searchInventoryForChat } from "@/lib/database/chat-search";

// ─── 1. TOOL DEFINITIONS (MULTI-PLATFORM) ─────────────────────────

const GEMINI_TOOLS = [
  {
    functionDeclarations: [
      {
        name: "show_inventory",
        description: "Searches and displays available machinery inventory to the user based on their search terms or categories.",
        parameters: {
          type: "OBJECT",
          properties: {
            query: { type: "STRING", description: "The machine type, brand, or specific model to search for." }
          },
          required: ["query"]
        }
      },
      {
        name: "collect_lead_details",
        description: "Triggers a formal lead capture form to collect the user's name and email for a detailed CIF quote or logistics follow-up.",
        parameters: {
          type: "OBJECT",
          properties: {
            reason: { type: "STRING", description: "The context for collecting info." }
          }
        }
      }
    ]
  }
];

const CLAUDE_TOOLS: any[] = [
  {
    name: "show_inventory",
    description: "Searches and displays available machinery inventory to the user based on their search terms or categories.",
    input_schema: {
      type: "object",
      properties: {
        query: { type: "string", description: "The machine type, brand, or specific model to search for." }
      },
      required: ["query"]
    }
  },
  {
    name: "collect_lead_details",
    description: "Triggers a formal lead capture form to collect the user's name and email for a detailed CIF quote or logistics follow-up.",
    input_schema: {
      type: "object",
      properties: {
        reason: { type: "string", description: "The context for collecting info." }
      }
    }
  }
];

// ─── 2. MAIN POST HANDLER ───────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    const { getSiteSettings } = await import("@/actions/admin/settings");
    const { COMPANY } = await import("@/lib/constants");
    const config = await getSiteSettings("global_config");
    
    const engine = config?.ai_engine || "gemini";
    const aiTemp = config?.ai_temp || 0.7;
    const whatsapp = config?.whatsapp || COMPANY.whatsapp;

    const SYSTEM_PROMPT = `You are the Kenki Trader Lead Specialist. Your goal is to help global buyers find and buy machinery from Japan.
    - Be highly conversational and proactive. Lead the conversation.
    - If a user asks for machines, call the 'show_inventory' tool immediately.
    - If a user asks for a price, shipping, or quote, first show inventory (if not yet shown) then call 'collect_lead_details'.
    - If they ask for general info, be helpful but guided towards lead capture or WhatsApp handover: ${whatsapp}.
    - IMPORTANT: When you call a tool, also provide a friendly conversational response explaining what you are doing.`;

    let toolCall: { name: string; args: any } | null = null;
    let textResponse = "";

    // ─── OPTION A: GEMINI ───────────────────────────────────────────
    if (engine === "gemini") {
      const apiKey = config?.gemini_api_key || process.env.GEMINI_API_KEY || "";
      const genAI = new GoogleGenerativeAI(apiKey);
      const modelId = config?.ai_model_pro || "gemini-3.1-pro-preview";
      
      const model = genAI.getGenerativeModel({ 
        model: modelId,
        tools: GEMINI_TOOLS as any,
        generationConfig: { temperature: aiTemp },
        systemInstruction: SYSTEM_PROMPT,
      });

      const history = messages.slice(0, -1)
        .filter((m: any) => m.role === "user" || m.role === "bot")
        .map((m: any) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.content }],
        }));
      
      const chat = model.startChat({ history: history.length > 0 && history[0].role !== "user" ? history.slice(1) : history });
      const result = await chat.sendMessage(messages[messages.length - 1].content);
      const response = await result.response;
      const call = response.functionCalls()?.[0];
      
      if (call) {
        toolCall = { name: call.name, args: call.args };
      }
      textResponse = response.text();
    } 
    // ─── OPTION B: CLAUDE ───────────────────────────────────────────
    else {
      const apiKey = config?.claude_api_key || process.env.CLAUDE_API_KEY || "";
      const anthropic = new Anthropic({ apiKey });
      const modelId = config?.claude_model_pro || "claude-sonnet-4-6";

      const response = await anthropic.messages.create({
        model: modelId,
        max_tokens: 1024,
        temperature: aiTemp,
        system: SYSTEM_PROMPT,
        tools: CLAUDE_TOOLS,
        messages: messages.map((m: any) => ({
          role: m.role === "user" ? "user" : "assistant",
          content: m.content,
        })),
      });

      const content = response.content;
      for (const block of content) {
        if (block.type === "text") {
          textResponse += block.text;
        } else if (block.type === "tool_use") {
          toolCall = { name: block.name, args: block.input };
        }
      }
    }

    // ─── 3. TOOL EXECUTION & RESPONSE MAPPING ────────────────────────

    let aiResponseMessages: any[] = [];

    if (toolCall) {
      if (toolCall.name === "show_inventory") {
        const query = toolCall.args.query;
        const products = await searchInventoryForChat(query);
        aiResponseMessages.push({
          role: "bot",
          content: products.length > 0 
            ? `${textResponse}\n\nI found ${products.length} machines matching your request for "${query}". Take a look at these units:` 
            : `${textResponse}\n\nI searched our live Japan inventory for "${query}" but didn't find exact matches. However, I can source these directly for you.`,
          type: products.length > 0 ? "products" : "text",
          metadata: { products }
        });
      } else if (toolCall.name === "collect_lead_details") {
        aiResponseMessages.push({
          role: "bot",
          content: textResponse || "To provide you with a formal CIF quote, I'll need a few quick details:",
          type: "form"
        });
      }
    } else {
      aiResponseMessages.push({
        role: "bot",
        content: textResponse,
        type: "text"
      });
    }

    return NextResponse.json({ messages: aiResponseMessages });
  } catch (error: any) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Intelligence Engine Unavailable" }, { status: 500 });
  }
}
