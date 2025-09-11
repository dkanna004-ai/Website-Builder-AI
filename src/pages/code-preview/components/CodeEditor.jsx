import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CodeEditor = ({ selectedFile, onCodeChange, isModified }) => {
  const [code, setCode] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [fontSize, setFontSize] = useState(14);
  const [wordWrap, setWordWrap] = useState(false);
  const textareaRef = useRef(null);

  const sampleCode = {
    'src/components/Header.jsx': `import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <Icon name="Zap" size={24} className="text-blue-600" />
              <span className="text-xl font-bold text-gray-900">
                AI Builder
              </span>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/features" 
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Features
            </Link>
            <Link 
              to="/pricing" 
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Pricing
            </Link>
            <Link 
              to="/contact" 
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Contact
            </Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;`,
    'src/pages/Home.jsx': `import React from 'react';
import Header from '../../../components/ui/Header';
import Icon from '../../../components/AppIcon';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Build Websites with
            <span className="text-blue-600"> AI Power</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Create stunning, responsive websites without coding. 
            Our AI-powered platform transforms your ideas into 
            production-ready applications in minutes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors">
              Start Building Free
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors">
              Watch Demo
            </button>
          </div>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Icon name="Zap" size={24} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Lightning Fast
            </h3>
            <p className="text-gray-600">
              Generate complete websites in minutes, not weeks.
            </p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Icon name="Palette" size={24} className="text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Beautiful Design
            </h3>
            <p className="text-gray-600">
              Professional designs that look great on all devices.
            </p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Icon name="Code" size={24} className="text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Clean Code
            </h3>
            <p className="text-gray-600">
              Export production-ready React code you can customize.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;`
  };

  useEffect(() => {
    if (selectedFile && sampleCode?.[selectedFile]) {
      setCode(sampleCode?.[selectedFile]);
    } else if (selectedFile) {
      setCode(`// ${selectedFile}\n// File content will be loaded here...`);
    }
  }, [selectedFile]);

  const handleCodeChange = (e) => {
    const newCode = e?.target?.value;
    setCode(newCode);
    onCodeChange?.(newCode);
  };

  const formatCode = () => {
    // Simple code formatting
    const formatted = code?.split('\n')?.map(line => line?.trim())?.join('\n')?.replace(/;/g, ';\n')?.replace(/{/g, '{\n')?.replace(/}/g, '\n}');
    setCode(formatted);
  };

  const handleSearch = () => {
    if (!searchTerm || !textareaRef?.current) return;
    
    const textarea = textareaRef?.current;
    const text = textarea?.value;
    const index = text?.toLowerCase()?.indexOf(searchTerm?.toLowerCase());
    
    if (index !== -1) {
      textarea?.focus();
      textarea?.setSelectionRange(index, index + searchTerm?.length);
    }
  };

  const insertSnippet = (snippet) => {
    const textarea = textareaRef?.current;
    if (!textarea) return;
    
    const start = textarea?.selectionStart;
    const end = textarea?.selectionEnd;
    const newCode = code?.substring(0, start) + snippet + code?.substring(end);
    setCode(newCode);
    
    // Set cursor position after inserted snippet
    setTimeout(() => {
      textarea?.focus();
      textarea?.setSelectionRange(start + snippet?.length, start + snippet?.length);
    }, 0);
  };

  const commonSnippets = [
    { label: 'useState', code: 'const [state, setState] = useState();' },
    { label: 'useEffect', code: 'useEffect(() => {\n  \n}, []);' },
    { label: 'Component', code: 'const Component = () => {\n  return (\n    <div>\n      \n    </div>\n  );\n};' },
    { label: 'Props', code: 'const Component = ({ prop1, prop2 }) => {' }
  ];

  return (
    <div className="h-full bg-card flex flex-col">
      {/* Editor Toolbar */}
      <div className="flex items-center justify-between p-3 border-b border-border bg-muted/30">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-foreground">
            {selectedFile || 'No file selected'}
          </span>
          {isModified && (
            <div className="w-2 h-2 bg-warning rounded-full" title="Modified" />
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            title="Search (Ctrl+F)"
          >
            <Icon name="Search" size={14} />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={formatCode}
            title="Format Code"
          >
            <Icon name="Code" size={14} />
          </Button>
          
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFontSize(Math.max(10, fontSize - 1))}
              title="Decrease Font Size"
            >
              <Icon name="Minus" size={12} />
            </Button>
            <span className="text-xs text-muted-foreground w-8 text-center">
              {fontSize}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFontSize(Math.min(24, fontSize + 1))}
              title="Increase Font Size"
            >
              <Icon name="Plus" size={12} />
            </Button>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setWordWrap(!wordWrap)}
            title="Toggle Word Wrap"
          >
            <Icon name="WrapText" size={14} />
          </Button>
        </div>
      </div>
      {/* Search Bar */}
      {isSearchOpen && (
        <div className="p-3 border-b border-border bg-muted/20">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Search in code..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              onKeyDown={(e) => e?.key === 'Enter' && handleSearch()}
              className="flex-1 px-3 py-1.5 text-sm border border-border rounded bg-background"
            />
            <Button variant="outline" size="sm" onClick={handleSearch}>
              <Icon name="Search" size={14} />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setIsSearchOpen(false)}
            >
              <Icon name="X" size={14} />
            </Button>
          </div>
        </div>
      )}
      {/* Code Snippets */}
      <div className="p-2 border-b border-border bg-muted/10">
        <div className="flex items-center space-x-1 overflow-x-auto">
          <span className="text-xs text-muted-foreground whitespace-nowrap mr-2">
            Snippets:
          </span>
          {commonSnippets?.map((snippet) => (
            <Button
              key={snippet?.label}
              variant="ghost"
              size="sm"
              onClick={() => insertSnippet(snippet?.code)}
              className="text-xs whitespace-nowrap"
            >
              {snippet?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Code Editor */}
      <div className="flex-1 relative">
        <textarea
          ref={textareaRef}
          value={code}
          onChange={handleCodeChange}
          className="w-full h-full p-4 bg-background text-foreground font-mono resize-none border-0 outline-none"
          style={{ 
            fontSize: `${fontSize}px`,
            whiteSpace: wordWrap ? 'pre-wrap' : 'pre',
            lineHeight: '1.5'
          }}
          placeholder="Select a file to start editing..."
          spellCheck={false}
        />
        
        {/* Line Numbers */}
        <div className="absolute left-0 top-0 w-12 h-full bg-muted/50 border-r border-border pointer-events-none">
          <div className="p-4 font-mono text-xs text-muted-foreground" style={{ fontSize: `${fontSize}px`, lineHeight: '1.5' }}>
            {code?.split('\n')?.map((_, index) => (
              <div key={index} className="text-right pr-2">
                {index + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Status Bar */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-border bg-muted/30 text-xs text-muted-foreground">
        <div className="flex items-center space-x-4">
          <span>Lines: {code?.split('\n')?.length}</span>
          <span>Characters: {code?.length}</span>
          <span>Language: JavaScript</span>
        </div>
        <div className="flex items-center space-x-2">
          <span>UTF-8</span>
          <span>•</span>
          <span>LF</span>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;