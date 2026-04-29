# Reflection

**Word Count:** ~320 words

Building this persona-based AI chatbot was an incredible exercise in practical prompt engineering. It quickly demonstrated that simply telling an LLM to "act like a professor" produces incredibly generic, boring, and predictable results.

### What Worked Well
The combination of Chain-of-Thought (CoT) and Few-Shot examples proved to be the most powerful mechanism for steering the model's behavior. By forcing the LLM to output its internal reasoning inside `<thinking>` tags before delivering the final response, I noticed a massive jump in the quality and consistency of the answers. It allowed the model to process constraints—like "think of a real-world analogy" for Abhimanyu or "analyze the time complexity bottleneck" for Kshitij—before generating the actual text the user sees.

Few-shot examples were also critical. Providing 3 specific, context-heavy dialogue examples essentially "calibrated" the tone of the model, stopping it from sounding like a generic AI assistant.

### The GIGO Principle in Action
The "Garbage In, Garbage Out" (GIGO) principle was painfully obvious during the initial testing phase. My first attempt at Anshuman's prompt was just a single sentence about being strict. The output was a cartoonishly angry bot that didn't actually teach anything. It was only when I refined the *input*—adding specific constraints about explaining the "why", avoiding casual language, and demanding first-principles thinking—that the *output* transformed into a genuinely helpful, albeit strict, educational mentor.

### Future Improvements
If I were to improve this system further, I would implement dynamic context injection. Currently, the bots have a static system prompt. It would be fascinating to inject data about the user's past performance (e.g., "The user struggled with arrays yesterday") directly into the system prompt before the API call, allowing the personas to personalize their teaching approach even further over time. I would also experiment with adjusting the temperature dynamically based on the persona (e.g., lower temperature for Anshuman to remain highly factual, slightly higher for Abhimanyu to be more creative with analogies).
