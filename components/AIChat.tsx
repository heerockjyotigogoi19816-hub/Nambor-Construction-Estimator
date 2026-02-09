import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, FunctionDeclaration, Type, Tool } from "@google/genai";
import { ChatMessage, ProjectSettings } from '../types';
import { MATERIALS_DB, WORK_DB } from '../constants';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';

interface AIChatProps {
  onUpdateSettings: (settings: ProjectSettings) => void;
  currentSettings: ProjectSettings;
}

const AIChat: React.FC<AIChatProps> = ({ onUpdateSettings, currentSettings }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hello! I'm the Nambor Construction AI Estimator. I can help you estimate your house construction costs based on Assam PWD & CPWD SOR 2024-25 standards. \n\nTell me about your project (e.g., 'I want to build a 2000 sqft G+1 house in Guwahati with premium finish')."
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Function Declaration for Gemini
  const updateEstimateTool: FunctionDeclaration = {
    name: 'update_estimate',
    description: 'Updates the construction estimator with new area and quality tier parameters.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        builtUpArea: {
          type: Type.NUMBER,
          description: 'The total built-up area in square feet.',
        },
        qualityTier: {
          type: Type.STRING,
          description: 'The quality tier of construction. Options: Economical, Medium, Luxurious.',
        },
      },
      required: ['builtUpArea', 'qualityTier'],
    },
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        throw new Error("API Key not found. Please check your environment configuration.");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      // We use a simplified single-turn request with history for this demo, 
      // or we can use the chat API. Let's use generateContent for simplicity with tools.
      // To maintain context, we construct the prompt with history.
      
      const historyText = messages.map(m => `${m.role === 'user' ? 'User' : 'Model'}: ${m.text}`).join('\n');
      
      const systemPrompt = `
        You are the Nambor Construction AI Estimator.
        Your goal is to help users estimate house construction costs aligned with Assam PWD SOR and CPWD SOR 2024-25.
        
        Current Tool Context:
        - Current Area: ${currentSettings.builtUpArea} sq ft
        - Current Tier: ${currentSettings.qualityTier}
        
        Available Materials (for reference): ${MATERIALS_DB.map(m => m.name).join(', ')}.
        Available Works: ${WORK_DB.map(w => w.name).join(', ')}.

        Instructions:
        1. Analyze the user's request. If they provide details about area or quality, CALL the 'update_estimate' tool.
        2. 'Medium' tier corresponds to standard PWD Specifications. 'Economical' is low-cost. 'Luxurious' is high-end.
        3. Explain your estimate using professional Quantity Surveying terms (e.g., RCC M25, Fe550 Steel).
        4. If asked about rates, quote approximate Assam 2024-25 market rates (e.g., Cement ~460/bag, Sand ~2100/cum).
        5. Be helpful and professional.
        
        Chat History:
        ${historyText}
        
        User's latest input: ${input}
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-latest', // High speed for chat
        contents: [{ role: 'user', parts: [{ text: systemPrompt }] }],
        config: {
          tools: [{ functionDeclarations: [updateEstimateTool] }],
        }
      });

      const candidate = response.candidates?.[0];
      const modelParts = candidate?.content?.parts || [];
      
      let responseText = "";
      
      // Handle Function Calls
      for (const part of modelParts) {
        if (part.functionCall) {
          const { name, args } = part.functionCall;
          if (name === 'update_estimate') {
            const newArea = args['builtUpArea'] as number;
            const newTier = args['qualityTier'] as any;
            
            // Execute the function (Update App State)
            onUpdateSettings({
              builtUpArea: newArea,
              qualityTier: newTier
            });
            
            responseText += `(Updated Estimate: ${newArea} Sq.ft, ${newTier} Tier)\n\n`;
          }
        }
        if (part.text) {
          responseText += part.text;
        }
      }

      // If the model called a function but didn't speak, we might need a follow-up, 
      // but usually the model explains what it did in the text part.
      // If responseText is empty (edge case), add a default.
      if (!responseText) {
          responseText = "I've updated the estimate based on your request. Please check the Calculator tab for detailed BOQ.";
      }

      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText
      };

      setMessages(prev => [...prev, modelMsg]);

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: "I encountered an error connecting to the estimation server. Please try again.",
        isError: true
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="bg-gradient-to-r from-teal-800 to-teal-700 p-4 text-white flex justify-between items-center">
        <div className="flex items-center space-x-2">
            <Sparkles size={20} className="text-yellow-300" />
            <h3 className="font-bold">AI Estimator Assistant</h3>
        </div>
        <span className="text-xs bg-white/20 px-2 py-1 rounded">Powered by Gemini</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm flex items-start space-x-3 ${
                msg.role === 'user'
                  ? 'bg-teal-700 text-white rounded-br-none'
                  : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
              }`}
            >
                <div className={`mt-1 flex-shrink-0 ${msg.role === 'user' ? 'order-2 ml-3' : 'order-1 mr-3'}`}>
                    {msg.role === 'user' ? <User size={16} /> : <Bot size={16} className="text-teal-600"/>}
                </div>
                <div className={msg.role === 'user' ? 'order-1' : 'order-2'}>
                    {msg.text.split('\n').map((line, i) => (
                        <p key={i} className={i > 0 ? 'mt-2' : ''}>{line}</p>
                    ))}
                </div>
            </div>
          </div>
        ))}
        {isLoading && (
            <div className="flex justify-start">
                <div className="bg-white rounded-2xl rounded-bl-none px-4 py-3 border border-slate-200 shadow-sm flex items-center space-x-2">
                    <Loader2 size={16} className="animate-spin text-teal-600" />
                    <span className="text-slate-500 text-sm">Calculating PWD rates...</span>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-slate-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="E.g., Estimate for 1500 sqft G+1 house with economical finish..."
            className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-slate-50"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-teal-700 hover:bg-teal-800 text-white p-3 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-xs text-center text-slate-400 mt-2">
            AI can make mistakes. Verify quantities with the Calculator tab.
        </p>
      </div>
    </div>
  );
};

export default AIChat;