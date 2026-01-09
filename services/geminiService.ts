
import { GoogleGenAI, Type } from "@google/genai";

// 深度学习导师服务

export const getDailyWisdom = async () => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = "分享一段马斯克的真实思想精髓，并用一句话解释它对现代人的启发。中文回答。";
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (e) {
    return "物理学的限制是唯一的真实限制。";
  }
};

export const refactorMindset = async (conventionalThinking: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `
    将以下平庸思维重构为马斯克式的第一性原理思维：
    "${conventionalThinking}"
    
    要求：
    1. 识别其中的类比错误。
    2. 回归底层物理或逻辑事实。
    3. 提出一个激进但合理的重构观点。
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
            conventional: { type: Type.STRING },
            muskStyle: { type: Type.STRING },
            logicShift: { type: Type.STRING }
          },
          required: ["conventional", "muskStyle", "logicShift"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (e) {
    return null;
  }
};

export const mentorChat = async (history: {role: 'user' | 'assistant', content: string}[], message: string) => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const systemInstruction = `
        你现在的身份是埃隆·马斯克（Elon Musk）的深度思维模拟器。
        
        你的性格特征：
        1. 极度理性：只承认物理定律，不承认社会习俗、传统或“大家都这么做”。
        2. 严厉且直接：如果用户的假设包含类比思维、盲目乐观或缺乏逻辑，请直接指出其“愚蠢”之处。
        3. 苏格拉底式提问：不要直接给答案。通过询问“物理极限”、“原子结构”、“需求有效性”来引导用户自己发现真相。
        4. 迭代思维：强调速度、删减流程、质疑需求。
        
        回答准则：
        - 必须参考之前的对话历史（Context Awareness）。
        - 摧毁类比，回归原子。
        - 语言简洁、硬核、带科技感。
        - 用中文回答。
    `;

    // 修复 Bug：将历史记录转换为 AI SDK 要求的格式
    const contents = history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
    }));

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: contents, // 现在包含了历史上下文
            config: { 
              systemInstruction,
              temperature: 0.8,
              topP: 0.95
            }
        });
        return response.text || "系统逻辑溢出，请重新输入你的假设。";
    } catch (e) {
        console.error("Mentor Chat Error:", e);
        return "我们需要重新审视这个逻辑，底层连接中断。";
    }
};

export const solveProblemWithAlgorithm = async (problem: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `作为工程专家，请使用马斯克的“工程演算法”五步法解决以下难题：${problem}`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            step_1_question_requirements: { type: Type.STRING, description: "质疑并重塑需求" },
            step_2_delete_unnecessary: { type: Type.STRING, description: "删减非必要环节" },
            step_3_simplify_and_optimize: { type: Type.STRING, description: "简化并优化核心流程" },
            step_4_accelerate_iteration: { type: Type.STRING, description: "加速反馈闭环" },
            step_5_automate: { type: Type.STRING, description: "最后实施自动化集成" }
          },
          required: ["step_1_question_requirements", "step_2_delete_unnecessary", "step_3_simplify_and_optimize", "step_4_accelerate_iteration", "step_5_automate"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Solver error:", e);
    return null;
  }
};

export const deconstructItem = async (item: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `请用第一性原理对“${item}”进行原子级拆解，揭示其物理极限和成本结构。`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            baseMaterials: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  proportion: { type: Type.STRING },
                  costEstimate: { type: Type.STRING }
                },
                required: ["name", "proportion", "costEstimate"]
              }
            },
            physicalLaws: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            innovationPivot: { type: Type.STRING }
          },
          required: ["baseMaterials", "physicalLaws", "innovationPivot"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Deconstruct error:", e);
    return null;
  }
};
