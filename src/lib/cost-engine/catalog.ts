import type { Model,TaskType } from './types';
const all:TaskType[]=['chat','classification/extraction','summarisation','code generation','RAG/Q&A','agentic/multi-step'];
const simple:TaskType[]=['chat','classification/extraction','summarisation','RAG/Q&A'];
const code:TaskType[]=[...simple,'code generation'];
export const MODELS:Model[]=[
{id:'openai-gpt-4o',provider:'OpenAI',name:'GPT-4o',tier:3,inputPerM:2.5,outputPerM:10,cachedInputPerM:1.25,batchDiscount:.5,tradeoff:'Strong general quality; highest cost in this family.',tasks:all},
{id:'openai-gpt-4o-mini',provider:'OpenAI',name:'GPT-4o mini',tier:2,inputPerM:.15,outputPerM:.6,cachedInputPerM:.075,batchDiscount:.5,tradeoff:'Good general utility with less frontier reasoning.',tasks:all},
{id:'openai-gpt-4.1-nano',provider:'OpenAI',name:'GPT-4.1 nano',tier:1,inputPerM:.1,outputPerM:.4,cachedInputPerM:.025,batchDiscount:.5,tradeoff:'Lowest price; best for narrow, testable tasks.',tasks:code},
{id:'anthropic-opus',provider:'Anthropic',name:'Claude 3 Opus',tier:3,inputPerM:15,outputPerM:75,cachedInputPerM:1.5,batchDiscount:.5,tradeoff:'Premium reasoning and writing at premium cost.',tasks:all},
{id:'anthropic-sonnet',provider:'Anthropic',name:'Claude 3.5 Sonnet',tier:2,inputPerM:3,outputPerM:15,cachedInputPerM:.3,batchDiscount:.5,tradeoff:'Balanced quality and speed.',tasks:all},
{id:'anthropic-haiku',provider:'Anthropic',name:'Claude 3.5 Haiku',tier:1,inputPerM:.8,outputPerM:4,cachedInputPerM:.08,batchDiscount:.5,tradeoff:'Fast and compact; weaker on long-horizon reasoning.',tasks:code},
{id:'google-gemini-pro',provider:'Google',name:'Gemini 1.5 Pro',tier:3,inputPerM:1.25,outputPerM:5,cachedInputPerM:.3125,batchDiscount:.5,tradeoff:'Long context and strong multimodal quality.',tasks:all},
{id:'google-gemini-flash',provider:'Google',name:'Gemini 1.5 Flash',tier:2,inputPerM:.075,outputPerM:.3,cachedInputPerM:.01875,batchDiscount:.5,tradeoff:'High throughput; reduced complex reasoning.',tasks:all},
{id:'google-gemini-flash8b',provider:'Google',name:'Gemini 1.5 Flash-8B',tier:1,inputPerM:.0375,outputPerM:.15,cachedInputPerM:.01,batchDiscount:.5,tradeoff:'Very low cost for constrained tasks.',tasks:simple},
{id:'mistral-large',provider:'Mistral',name:'Mistral Large',tier:3,inputPerM:2,outputPerM:6,batchDiscount:.5,tradeoff:'Frontier family option with broad capability.',tasks:all},
{id:'mistral-small',provider:'Mistral',name:'Mistral Small',tier:2,inputPerM:.2,outputPerM:.6,batchDiscount:.5,tradeoff:'Balanced European-hosted option.',tasks:all},
{id:'mistral-nemo',provider:'Mistral',name:'Mistral Nemo',tier:1,inputPerM:.15,outputPerM:.15,batchDiscount:.5,tradeoff:'Cheap, best with structured evaluation.',tasks:simple},
{id:'deepseek-r1',provider:'DeepSeek',name:'DeepSeek R1',tier:3,inputPerM:.55,outputPerM:2.19,cachedInputPerM:.14,batchDiscount:0,tradeoff:'Reasoning focused; latency can vary.',tasks:all},
{id:'deepseek-v3',provider:'DeepSeek',name:'DeepSeek V3',tier:2,inputPerM:.27,outputPerM:1.1,cachedInputPerM:.07,batchDiscount:0,tradeoff:'Strong price-performance with vendor trade-offs.',tasks:all},
{id:'deepseek-chat',provider:'DeepSeek',name:'DeepSeek Chat',tier:1,inputPerM:.14,outputPerM:.28,cachedInputPerM:.07,batchDiscount:0,tradeoff:'Economical for simple chat and extraction.',tasks:simple},
{id:'groq-llama-70b',provider:'Groq',name:'Llama 3.3 70B',tier:3,inputPerM:.59,outputPerM:.79,cachedInputPerM:.295,batchDiscount:0,tradeoff:'Fast open-weight serving; not proprietary frontier.',tasks:all},
{id:'groq-llama-8b',provider:'Groq',name:'Llama 3.1 8B',tier:2,inputPerM:.05,outputPerM:.08,cachedInputPerM:.025,batchDiscount:0,tradeoff:'Very fast and inexpensive; needs evaluation.',tasks:code},
{id:'groq-gemma',provider:'Groq',name:'Gemma 2 9B',tier:1,inputPerM:.2,outputPerM:.2,cachedInputPerM:.1,batchDiscount:0,tradeoff:'Small open model for narrow tasks.',tasks:simple}
];
export const modelById=(id:string)=>MODELS.find(m=>m.id===id);
export const providers=[...new Set(MODELS.map(m=>m.provider))];
