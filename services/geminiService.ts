
import { GoogleGenAI, Type } from "@google/genai";

// 马斯克思维风格的 AI 服务

export const getMuskAdvice = async (userPrompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    你是一个接受过埃隆·马斯克原则、方法论和公开演讲训练的 AI。
    你的目标是帮助用户将“第一性原理”和马斯克的“工程演算法”应用到他们的问题中。
    回答要直接、理性，聚焦于根本事实（物理学）。
    保持回复简练、大胆，且具有高度的逻辑性。用中文回答。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.8,
        topP: 0.9,
      },
    });

    return response.text || "我无法理清那个逻辑。让我们尝试再次简化问题。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "连接神经链路时出错。";
  }
};

export const getDailyWisdom = async () => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = "以马斯克的口吻，给今天的创业者或工程师分享一段关于‘第一性原理’或‘克服困难’的简短推文，不超过50字。";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { temperature: 0.9 }
    });
    return response.text;
  } catch (e) {
    return "物理学的限制是唯一的真实限制。其他的只是建议。";
  }
};

export const solveProblemWithAlgorithm = async (problem: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    请针对以下问题应用马斯克的“五步工程演算法”：
    "${problem}"
    
    请严格按照提供的 Schema 分步拆解。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            make_requirements_less_dumb: {
              type: Type.STRING,
              description: "步骤1：质疑并简化需求。"
            },
            delete_part_or_process: {
              type: Type.STRING,
              description: "步骤2：确定哪些部分或流程可以被直接删除。"
            },
            simplify_or_optimize: {
              type: Type.STRING,
              description: "步骤3：对核心组件进行精简或优化。"
            },
            accelerate_cycle_time: {
              type: Type.STRING,
              description: "步骤4：如何加快迭代和生产速度。"
            },
            automate: {
              type: Type.STRING,
              description: "步骤5：对优化后的流程进行自动化。"
            }
          },
          required: [
            "make_requirements_less_dumb",
            "delete_part_or_process",
            "simplify_or_optimize",
            "accelerate_cycle_time",
            "automate"
          ]
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    return null;
  } catch (error) {
    console.error("Algorithm Solver Error:", error);
    return null;
  }
};
