import React, { useState, useEffect, useMemo } from 'react';
import { Play, RotateCcw, Terminal, ArrowLeft, Code2, FileText, ChevronDown, ChevronUp, Copy, Check, Send, AlertCircle, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const API_ENDPOINT = "https://emkc.org/api/v2/piston/execute";

export default function IDE({ problem, onBack, onNext, onSolved }) {
    const [code, setCode] = useState("");
    const [output, setOutput] = useState("");
    const [isRunning, setIsRunning] = useState(false);
    const [consoleExpanded, setConsoleExpanded] = useState(false);
    const [copied, setCopied] = useState(false);
    const [status, setStatus] = useState('idle'); // 'idle', 'running', 'success', 'error'
    const [attempts, setAttempts] = useState(0);

    // Build markdown description from problem fields
    const fullDescription = useMemo(() => {
        if (!problem) return "";

        const cleanDesc = (problem.description || "")
            .replace(/(?:Example \d:|Constraints:)[\s\S]*/, '')
            .trim();

        let desc = `${cleanDesc} \n\n`;

        if (problem.examples && problem.examples.length > 0) {
            desc += `### Examples\n\n`;
            problem.examples.forEach(ex => {
                desc += `** Example ${ex.example_num}:**\n`;
                desc += "```\n" + ex.example_text + "\n```\n\n";
            });
        }

        if (problem.constraints && problem.constraints.length > 0) {
            desc += `### Constraints\n\n`;
            desc += problem.constraints.map(c => `- \`${c}\``).join('\n');
        }

        return desc;
    }, [problem]);

    // Initialize code when problem changes
    useEffect(() => {
        if (problem && problem.starter_code) {
            setCode(problem.starter_code);
        } else {
            setCode("# Write your solution here\n\ndef solution():\n    pass\n");
        }
        setOutput("");
        setStatus('idle');
        setAttempts(0);
    }, [problem]);

    const runCode = async (isSubmission = false) => {
        setIsRunning(true);
        setStatus('running');
        setConsoleExpanded(true);
        setOutput("⏳ Running code...");

        try {
            const response = await fetch(API_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    language: "python",
                    version: "3.10.0",
                    files: [{ content: code }]
                })
            });
            const result = await response.json();

            if (result.run) {
                const out = result.run.output;

                // Simple heuristic check: if stderr exists or output is empty, it's likely an error
                if (result.run.stderr) {
                    setOutput(result.run.stderr);
                    if (isSubmission) handleSubmissionResult(false);
                } else if (!out && !result.run.stdout) {
                    setOutput("⚠ No output generated.");
                    if (isSubmission) handleSubmissionResult(false);
                } else {
                    setOutput(out || "✓ Code executed successfully.");
                    if (isSubmission) handleSubmissionResult(true);
                }
            } else {
                setOutput("❌ Error: Failed to execute code.");
                if (isSubmission) handleSubmissionResult(false);
            }
        } catch (error) {
            setOutput(`❌ Error: ${error.message}`);
            if (isSubmission) handleSubmissionResult(false);
        } finally {
            setIsRunning(false);
        }
    };

    const handleSubmissionResult = (isSuccess) => {
        if (isSuccess) {
            setStatus('success');
            if (onSolved) onSolved();
            // Allow user to see success message before offering next question
        } else {
            setStatus('error');
            setAttempts(prev => prev + 1);
        }
    };

    const resetCode = () => {
        if (problem && problem.starter_code) {
            setCode(problem.starter_code);
        } else {
            setCode("# Write your solution here\n\ndef solution():\n    pass\n");
        }
        setOutput("");
        setStatus('idle');
    };

    const copyCode = async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const getDifficultyStyles = (difficulty) => {
        switch (difficulty) {
            case 'Easy':
                return 'bg-green-500/15 text-green-400 border-green-500/30';
            case 'Medium':
                return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
            case 'Hard':
                return 'bg-red-500/15 text-red-400 border-red-500/30';
            default:
                return 'bg-slate-500/15 text-slate-400 border-slate-500/30';
        }
    };

    if (!problem) {
        return (
            <div className="h-full flex items-center justify-center bg-app-bg">
                <div className="text-center">
                    <Code2 size={48} className="mx-auto mb-4 text-slate-600" />
                    <p className="text-slate-400">No problem selected</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full flex bg-app-bg overflow-hidden relative">
            {/* Left Panel - Problem Description */}
            <div className="w-[420px] flex flex-col border-r border-white/5 bg-surface shrink-0">
                {/* Problem Header */}
                <div className="p-5 border-b border-white/5">
                    <div className="flex items-center gap-3 mb-4">
                        <button
                            onClick={onBack}
                            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
                        >
                            <ArrowLeft size={18} />
                        </button>
                        <div className="flex items-center gap-2">
                            <FileText size={18} className="text-blue-400" />
                            <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Problem</span>
                        </div>
                    </div>

                    <h1 className="text-xl font-bold text-white mb-3 leading-tight">
                        {problem.id}. {problem.title}
                    </h1>

                    <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${getDifficultyStyles(problem.difficulty)}`}>
                            {problem.difficulty}
                        </span>
                        {problem.tags && problem.tags.slice(0, 3).map(tag => (
                            <span
                                key={tag}
                                className="px-2.5 py-1 rounded-md text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Problem Description */}
                <div className="flex-1 overflow-y-auto p-5">
                    <div className="prose prose-invert prose-sm max-w-none 
                        prose-headings:text-slate-200 prose-headings:font-semibold prose-headings:mb-3
                        prose-p:text-slate-400 prose-p:leading-relaxed
                        prose-code:text-cyan-400 prose-code:bg-cyan-500/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
                        prose-pre:bg-black/30 prose-pre:border prose-pre:border-white/5 prose-pre:rounded-lg
                        prose-li:text-slate-400 prose-li:marker:text-slate-600
                        prose-strong:text-slate-300"
                    >
                        <ReactMarkdown>{fullDescription}</ReactMarkdown>
                    </div>
                </div>
            </div>

            {/* Right Panel - Code Editor + Console */}
            <div className="flex-1 flex flex-col min-w-0 bg-[#0a0e17]">
                {/* Editor Toolbar */}
                <div className="h-14 border-b border-white/5 flex items-center justify-between px-5 bg-surface shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
                            <Code2 size={14} className="text-blue-400" />
                            <span className="text-xs font-semibold text-blue-400">Python 3</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={copyCode}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all text-xs font-medium"
                        >
                            {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                            {copied ? 'Copied!' : 'Copy'}
                        </button>
                        <button
                            onClick={resetCode}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all text-xs font-medium"
                        >
                            <RotateCcw size={14} />
                            Reset
                        </button>
                        <div className="h-6 w-px bg-white/10 mx-1"></div>
                        <button
                            onClick={() => runCode(false)}
                            disabled={isRunning}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all
                                ${isRunning
                                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                                }`}
                        >
                            <Play size={14} fill="currentColor" />
                            Run
                        </button>
                        <button
                            onClick={() => runCode(true)}
                            disabled={isRunning}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all
                                ${isRunning
                                    ? 'bg-primary/50 text-white/70 cursor-not-allowed'
                                    : 'bg-primary hover:bg-secondary text-white shadow-lg shadow-primary/25 hover:shadow-primary/40'
                                }`}
                        >
                            <Send size={14} />
                            Submit
                        </button>
                    </div>
                </div>

                {/* Environment Warning */}
                <div className="bg-blue-500/5 border-b border-white/5 px-5 py-2 flex items-start gap-3">
                    <AlertCircle size={14} className="text-blue-400 mt-0.5 shrink-0" />
                    <p className="text-xs text-slate-400 leading-relaxed">
                        <strong className="text-blue-400">Note:</strong> This is a standard Python environment. You must define your own classes, import modules, and call your function in a <code className="font-mono text-blue-300 bg-blue-500/10 px-1 rounded">if __name__ == '__main__':</code> block to see output.
                    </p>
                </div>

                {/* Code Editor */}
                <div className="flex-1 relative overflow-hidden">
                    {/* Line numbers gutter */}
                    <div className="absolute left-0 top-0 bottom-0 w-12 bg-black/20 border-r border-white/5 flex flex-col pt-4 text-right pr-3 select-none pointer-events-none overflow-hidden">
                        {code.split('\n').map((_, i) => (
                            <div key={i} className="text-xs text-slate-600 leading-6 font-mono">
                                {i + 1}
                            </div>
                        ))}
                    </div>

                    {/* Editor textarea */}
                    <textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        className="w-full h-full bg-transparent text-slate-300 font-mono text-sm p-4 pl-16 outline-none resize-none leading-6 overflow-auto"
                        spellCheck="false"
                        placeholder="Write your code here..."
                    />
                </div>

                {/* Console Panel */}
                <div className={`border-t border-white/5 bg-surface transition-all duration-200 shrink-0 ${consoleExpanded ? 'h-48' : 'h-12'}`}>
                    {/* Console Header */}
                    <button
                        onClick={() => setConsoleExpanded(!consoleExpanded)}
                        className="w-full h-12 px-5 flex items-center justify-between hover:bg-white/[0.02] transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <Terminal size={16} className="text-slate-500" />
                            <span className="text-sm font-medium text-slate-400">Console</span>
                            {output && !consoleExpanded && (
                                <span className={`text-xs truncate max-w-[300px] ${status === 'error' ? 'text-red-400' : status === 'success' ? 'text-green-400' : 'text-slate-600'}`}>
                                    {output.slice(0, 50)}...
                                </span>
                            )}
                        </div>
                        {consoleExpanded ? (
                            <ChevronDown size={16} className="text-slate-500" />
                        ) : (
                            <ChevronUp size={16} className="text-slate-500" />
                        )}
                    </button>

                    {/* Console Output */}
                    {consoleExpanded && (
                        <div className="h-36 overflow-y-auto px-5 pb-4">
                            {output ? (
                                <pre className={`font-mono text-sm whitespace-pre-wrap ${status === 'error' ? 'text-red-400' : status === 'success' ? 'text-green-400' : 'text-slate-400'}`}>
                                    {output}
                                </pre>
                            ) : (
                                <div className="h-full flex items-center justify-center text-slate-600">
                                    <div className="text-center">
                                        <Terminal size={24} className="mx-auto mb-2 opacity-50" />
                                        <p className="text-sm">Run your code to see output here</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Success/Error Overlay/Toast */}
            {status === 'success' && (
                <div className="absolute top-20 right-8 z-50 animate-in fade-in slide-in-from-right-10">
                    <div className="bg-surface border border-green-500/20 shadow-2xl shadow-green-500/10 rounded-xl p-5 w-80 backdrop-blur-md">
                        <div className="flex items-start gap-4">
                            <div className="p-2 rounded-full bg-green-500/20 text-green-400 shrink-0">
                                <Check size={20} strokeWidth={3} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold mb-1">Success!</h3>
                                <p className="text-slate-400 text-sm mb-4">Your solution passed successfully.</p>
                                <button
                                    onClick={onNext}
                                    className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold text-sm transition-colors"
                                >
                                    Next Problem <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {status === 'error' && attempts === 1 && (
                <div className="absolute top-20 right-8 z-50 animate-in fade-in slide-in-from-right-10 duration-300">
                    <div className="bg-surface border border-red-500/20 shadow-2xl shadow-red-500/10 rounded-xl p-5 w-80 backdrop-blur-md">
                        <div className="flex items-start gap-4">
                            <div className="p-2 rounded-full bg-red-500/20 text-red-400 shrink-0">
                                <AlertCircle size={20} strokeWidth={3} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold mb-1">Incorrect</h3>
                                <p className="text-slate-400 text-sm mb-3">Your code didn't run correctly. Please try again.</p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="text-xs font-semibold text-slate-500 hover:text-white transition-colors"
                                >
                                    Dismiss
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {status === 'error' && attempts > 1 && (
                <div className="absolute top-20 right-8 z-50 animate-in fade-in slide-in-from-right-10 duration-300">
                    <div className="bg-surface border border-red-500/20 shadow-2xl shadow-red-500/10 rounded-xl p-5 w-80 backdrop-blur-md">
                        <div className="flex items-start gap-4">
                            <div className="p-2 rounded-full bg-red-500/20 text-red-400 shrink-0">
                                <AlertCircle size={20} strokeWidth={3} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold mb-1">Incorrect</h3>
                                <p className="text-slate-400 text-sm mb-3">Still incorrect. You can keep trying or skip.</p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setStatus('idle')}
                                        className="flex-1 py-1.5 px-3 bg-white/5 hover:bg-white/10 text-slate-300 rounded text-xs font-semibold transition-colors"
                                    >
                                        Try Again
                                    </button>
                                    <button
                                        onClick={onNext}
                                        className="flex-1 py-1.5 px-3 bg-white/5 hover:bg-white/10 text-slate-300 rounded text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                                    >
                                        Skip <ArrowRight size={12} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
