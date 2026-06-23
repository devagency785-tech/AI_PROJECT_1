def run_chatbot():
    print("==================================================")
    print("      DECODELABS RULE-BASED AI CHATBOT V1.0       ")
    print("==================================================")
    print("Hello! I am your AI Assistant.")
    print("Type your questions below. Type 'help' to see what I can do.")
    print("To end the conversation, type 'exit' or 'bye'.\n")

    # Knowledge Base: Dictionary mapping exact user inputs to responses
    # This provides O(1) Constant Time complexity lookup, avoiding the O(n) if-elif ladder anti-pattern.
    responses = {
        # Greetings
        "hello": "Hi there! Welcome to DecodeLabs. How can I help you today?",
        "hi": "Hello! Hope you're doing well. What can I do for you?",
        "hey": "Hey! How's it going? Ask me anything!",
        
        # General Info
        "how are you": "I'm doing great, thank you for asking! Ready to help you with your queries.",
        "who are you": "I am a Rule-Based AI Chatbot created for the DecodeLabs AI Internship (Project 1).",
        "creator": "I was built by a talented AI Intern at DecodeLabs!",
        
        # Specific Project Info
        "decodelabs": "DecodeLabs is an innovative organization providing advanced tech training and industrial kits.",
        "project": "This is Project 1: A deterministic Rule-Based Chatbot built to master control flow and dictionary lookups.",
        
        # Help Menu
        "help": "You can ask me about:\n- Greetings ('hello', 'hi', 'hey')\n- DecodeLabs ('decodelabs')\n- This project ('project')\n- General queries ('how are you', 'who are you', 'creator')\n- Exit ('exit', 'bye')"
    }

    # Exit commands are handled separately to break the loop cleanly
    exit_commands = {"exit", "bye", "quit"}

    # Input loop: Infinite cycle until exit command is entered
    while True:
        # 1. INPUT: Capture raw user input
        try:
            raw_input = input("You: ")
        except (KeyboardInterrupt, EOFError):
            print("\n\nChatbot: Exiting program. Goodbye!")
            break

        # 2. SANITIZATION: Normalize case and remove surrounding whitespace
        cleaned_input = raw_input.lower().strip()

        # If user input is empty, ignore it and continue
        if not cleaned_input:
            continue

        # 3. PROCESS & OUTPUT: Check for exit commands or lookup in knowledge base
        if cleaned_input in exit_commands:
            print("Chatbot: Goodbye! Thank you for using DecodeLabs AI Chatbot.")
            break
            
        # O(1) Atomic lookup using .get() with a default fallback response
        reply = responses.get(
            cleaned_input, 
            "Chatbot: I'm sorry, I don't understand that command. Type 'help' to see list of valid commands."
        )
        
        print(f"Chatbot: {reply}\n")

if __name__ == "__main__":
    run_chatbot()
