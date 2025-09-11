import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';
import { generateText } from '../../services/geminiService';

const AIChatAssistant = ({ isOpen = false, onToggle }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: 'Hi! I\'m your AI assistant powered by Gemini. I can help you build your website, suggest improvements, or answer questions about the platform.',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasNotification, setHasNotification] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef?.current) {
      inputRef?.current?.focus();
    }
  }, [isOpen]);

  const handleSendMessage = async (e) => {
    e?.preventDefault();
    if (!inputValue?.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    setError(null);

    try {
      // Use actual Gemini API instead of mock response
      const aiResponse = await generateText(inputValue);
      
      const responseMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, responseMessage]);
    } catch (error) {
      console.error('Error generating AI response:', error);
      setError('Sorry, I encountered an error. Please check your API key and try again.');
      
      const errorMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: 'Sorry, I encountered an error while processing your request. Please make sure your Gemini API key is configured correctly and try again.',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickActions = [
    { label: 'Improve my website design', icon: 'Palette' },
    { label: 'Add new components', icon: 'Plus' },
    { label: 'Fix layout issues', icon: 'Layout' },
    { label: 'Optimize my code', icon: 'Code' },
    { label: 'Explain this feature', icon: 'HelpCircle' },
    { label: 'Generate content ideas', icon: 'Lightbulb' }
  ];

  const formatTime = (date) => {
    return date?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleQuickAction = (actionLabel) => {
    setInputValue(actionLabel);
    if (inputRef?.current) {
      inputRef?.current?.focus();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={onToggle}
          className="relative w-14 h-14 rounded-full bg-primary hover:bg-primary/90 shadow-elevation-3 transition-all duration-200 hover:scale-105"
          aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
        >
          <Icon name={isOpen ? "X" : "MessageCircle"} size={24} color="white" />
          {hasNotification && !isOpen && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full animate-pulse"></div>
          )}
        </Button>
      </div>

      {/* Chat Interface */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-card border border-border rounded-lg shadow-elevation-4 z-40 flex flex-col animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Icon name="Bot" size={16} color="white" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Gemini AI Assistant</h3>
                <p className="text-xs text-success flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  Online
                </p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onToggle} aria-label="Close chat">
              <Icon name="X" size={16} />
            </Button>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mx-4 mt-2 p-2 bg-error/10 border border-error/20 rounded-md">
              <p className="text-xs text-error">{error}</p>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages?.map((message) => (
              <div
                key={message?.id}
                className={`flex ${message?.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3 py-2 ${
                    message?.type === 'user' ?'bg-primary text-primary-foreground' :'bg-muted text-foreground border'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message?.content}</p>
                  <p className={`text-xs mt-1 ${
                    message?.type === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                  }`}>
                    {formatTime(message?.timestamp)}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-muted border rounded-lg px-3 py-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-4 py-2 border-t border-border">
            <div className="flex flex-wrap gap-2">
              {quickActions?.slice(0, 4)?.map((action) => (
                <Button
                  key={action?.label}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAction(action?.label)}
                  className="text-xs flex-shrink-0"
                  disabled={isTyping}
                >
                  <Icon name={action?.icon} size={12} />
                  <span className="ml-1 truncate">{action?.label?.split(' ')?.[0]}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-border">
            <div className="flex space-x-2">
              <Input
                ref={inputRef}
                type="text"
                placeholder="Ask Gemini anything..."
                value={inputValue}
                onChange={(e) => setInputValue(e?.target?.value)}
                className="flex-1"
                disabled={isTyping}
              />
              <Button 
                type="submit" 
                disabled={!inputValue?.trim() || isTyping}
                aria-label="Send message"
              >
                <Icon name="Send" size={16} />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Powered by Google Gemini AI
            </p>
          </form>
        </div>
      )}

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/20 z-30 md:hidden" onClick={onToggle} />
      )}
    </>
  );
};

export default AIChatAssistant;