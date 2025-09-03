import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, MessageSquare, Plus, Clock } from 'lucide-react';

const ChatApp = () => {
    const [conversations, setConversations] = useState({});
    const [activeConversationId, setActiveConversationId] = useState('conv-1');
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [userId] = useState('client789');
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!conversations[activeConversationId]) {
            setConversations(prev => ({
                ...prev,
                [activeConversationId]: {
                    id: activeConversationId,
                    name: `Conversa ${activeConversationId.split('-')[1]}`,
                    messages: []
                }
            }));
        }
    }, [activeConversationId, conversations]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [conversations[activeConversationId]?.messages]);

    const sendMessage = async () => {
        if (!message.trim() || isLoading) return;

        const userMessage = {
            id: Date.now(),
            type: 'user',
            content: message,
            timestamp: new Date().toISOString()
        };

        setConversations(prev => ({
            ...prev,
            [activeConversationId]: {
                ...prev[activeConversationId],
                messages: [...(prev[activeConversationId]?.messages || []), userMessage]
            }
        }));

        setMessage('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: message,
                    user_id: userId,
                    conversation_id: activeConversationId
                })
            });

            if (!response.ok) {
                throw new Error('Erro na requisição');
            }

            const data = await response.json();

            const botMessage = {
                id: Date.now() + 1,
                type: 'bot',
                content: data.response,
                agent_workflow: data.agent_workflow,
                source_agent_response: data.source_agent_response,
                timestamp: new Date().toISOString()
            };

            setConversations(prev => ({
                ...prev,
                [activeConversationId]: {
                    ...prev[activeConversationId],
                    messages: [...prev[activeConversationId].messages, botMessage]
                }
            }));

        } catch (error) {
            console.error('Erro ao enviar mensagem:', error);

            const errorMessage = {
                id: Date.now() + 1,
                type: 'bot',
                content: 'Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente.',
                agent_workflow: [{ agent: 'ErrorHandler', decision: 'Error' }],
                timestamp: new Date().toISOString()
            };

            setConversations(prev => ({
                ...prev,
                [activeConversationId]: {
                    ...prev[activeConversationId],
                    messages: [...prev[activeConversationId].messages, errorMessage]
                }
            }));
        } finally {
            setIsLoading(false);
        }
    };

    const createNewConversation = () => {
        const newId = `conv-${Date.now()}`;
        setActiveConversationId(newId);
    };

    const getAgentIcon = (workflow) => {
        if (!workflow || workflow.length === 0) return '🤖';
        const lastAgent = workflow[workflow.length - 1].agent;
        switch (lastAgent) {
            case 'KnowledgeAgent': return '📚';
            case 'MathAgent': return '🧮';
            case 'RouterAgent': return '🔀';
            default: return '🤖';
        }
    };

    const getAgentColor = (workflow) => {
        if (!workflow || workflow.length === 0) return 'bg-blue-500';
        const lastAgent = workflow[workflow.length - 1].agent;
        switch (lastAgent) {
            case 'KnowledgeAgent': return 'bg-green-500';
            case 'MathAgent': return 'bg-purple-500';
            case 'RouterAgent': return 'bg-orange-500';
            default: return 'bg-blue-500';
        }
    };

    const formatTime = (timestamp) => {
        return new Date(timestamp).toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const currentConversation = conversations[activeConversationId];

    return (
        <div className="flex h-screen bg-gray-100">
            <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-4 border-b border-gray-200">
                    <button
                        onClick={createNewConversation}
                        className="w-full flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        <Plus size={20} />
                        Nova Conversa
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {Object.values(conversations).map((conv: any) => (
                        <div
                            key={conv.i}
                            onClick={() => setActiveConversationId(conv.id)}
                            className={`p-4 cursor-pointer border-b border-gray-100 hover:bg-gray-50 ${activeConversationId === conv.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <MessageSquare size={16} className="text-gray-500" />
                                <div className="flex-1 min-w-0">
                                    <div className="font-medium text-sm text-gray-900 truncate">
                                        {conv.name}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                        {conv.messages.length} mensagens
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex-1 flex flex-col">
                <div className="bg-white border-b border-gray-200 p-4">
                    <div className="flex items-center gap-3">
                        <Bot size={24} className="text-blue-600" />
                        <div>
                            <h1 className="text-lg font-semibold text-gray-900">
                                Chatbot Modular
                            </h1>
                            <p className="text-sm text-gray-500">
                                {currentConversation?.name || 'Selecione uma conversa'}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {currentConversation?.messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`flex gap-3 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${msg.type === 'user' ? 'order-2' : ''}`}>
                                <div className={`flex items-center gap-2 mb-1 ${msg.type === 'user' ? 'justify-end' : ''}`}>
                                    {msg.type === 'user' ? (
                                        <User size={16} className="text-gray-500" />
                                    ) : (
                                        <div className="flex items-center gap-1">
                                            <span className="text-sm">
                                                {getAgentIcon(msg.agent_workflow)}
                                            </span>
                                            <Bot size={16} className="text-gray-500" />
                                            {msg.agent_workflow && msg.agent_workflow.length > 0 && (
                                                <span className={`text-xs px-2 py-1 rounded-full text-white ${getAgentColor(msg.agent_workflow)}`}>
                                                    {msg.agent_workflow[msg.agent_workflow.length - 1].agent}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                    <span className="text-xs text-gray-400 flex items-center gap-1">
                                        <Clock size={12} />
                                        {formatTime(msg.timestamp)}
                                    </span>
                                </div>

                                <div
                                    className={`px-4 py-2 rounded-lg ${msg.type === 'user'
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-white border border-gray-200 text-gray-900'
                                        }`}
                                >
                                    <p className="text-sm leading-relaxed">{msg.content}</p>

                                    {msg.type === 'bot' && msg.agent_workflow && (
                                        <div className="mt-2 pt-2 border-t border-gray-100">
                                            <div className="text-xs text-gray-500">
                                                <span className="font-medium">Workflow:</span>
                                                {msg.agent_workflow.map((step, index) => (
                                                    <span key={index} className="ml-1">
                                                        {step.agent}
                                                        {step.decision && ` → ${step.decision}`}
                                                        {index < msg.agent_workflow.length - 1 && ' → '}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex justify-start gap-3">
                            <div className="max-w-xs">
                                <div className="flex items-center gap-2 mb-1">
                                    <Bot size={16} className="text-gray-500" />
                                    <span className="text-xs text-gray-400">Digitando...</span>
                                </div>
                                <div className="bg-white border border-gray-200 rounded-lg px-4 py-2">
                                    <div className="flex gap-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                <div className="bg-white border-t border-gray-200 p-4">
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                            placeholder="Digite sua mensagem..."
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                            disabled={isLoading}
                        />
                        <button
                            onClick={sendMessage}
                            disabled={isLoading || !message.trim()}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <Send size={20} />
                        </button>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                        <span className="text-xs text-gray-500">Exemplos:</span>
                        {[
                            "Qual a taxa da maquininha?",
                            "Posso usar meu celular como maquininha?",
                            "Quanto é 65 x 3.11?"
                        ].map((example, index) => (
                            <button
                                key={index}
                                onClick={() => setMessage(example)}
                                className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition-colors"
                                disabled={isLoading}
                            >
                                {example}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatApp;