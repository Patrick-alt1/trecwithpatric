import React, { useState, useRef, useEffect } from 'react';

const ChatBot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  // Create a reference for the message container to scroll to the bottom
  const messagesEndRef = useRef(null);
  
  // Define possible product questions and responses with more flexible regex
  const responses = [
    {
      regex: /price|cost|how much/i,
      replies: [
        "This medicine costs $19.99 per pack.",
        "The price of this product is $19.99.",
        "You can get this medicine for $19.99."
      ]
    },
    {
      regex: /usage|how to use|dosage|how should I take/i,
      replies: [
        "Please follow the dosage instructions on the package or as prescribed by your doctor.",
        "Typically, you take one tablet twice daily after meals, unless your doctor advises otherwise.",
        "Always read the label carefully and follow the recommended dosage."
      ]
    },
    {
      regex: /side effects|adverse effects|reactions/i,
      replies: [
        "Common side effects may include nausea, dizziness, or headache.",
        "Some people may experience mild side effects; contact your doctor if symptoms persist.",
        "Please consult your doctor for detailed information on potential side effects."
      ]
    },
    {
      regex: /thanks|Thank you|Gracious/i,
      replies: [
        "Your welcome .",
        "Thanks for shopping with us welcome back .",
        "For any other questions regarding our project feel free to ask"
      ]
    },
    {
      regex: /availability|in stock|can I buy/i,
      replies: [
        "This product is currently in stock.",
        "Yes! The medicine is available for purchase online.",
        "You can order it now; it’s available."
      ]
    },
    {
      regex: /delivery|shipping|how long to deliver/i,
      replies: [
        "Delivery usually takes 3-5 business days depending on your location.",
        "We offer fast shipping; expect your order within 3-5 days.",
        "Orders are processed quickly and shipped within a few days."
      ]
    },
    {
      regex: /return|refund|exchange/i,
      replies: [
        "You can return unopened products within 30 days for a full refund.",
        "Our pharmacy offers a 30-day return policy on eligible products.",
        "If you’re not satisfied, contact us within 30 days for a refund."
      ]
    },
    
    {
      regex: /paracetamol|tablets|capsules/i,
      replies: [
        "It costs 50 ksh.",
        "They are high quality products approved by our doctors!",
        "Please consult a doctor for the right prescription ."
        
      ]
    },
    {
      regex: /hi|hello|hey/i,
      replies: [
        "Hello! How can I help you today?",
        "Hi there! Looking for any medicine in particular?",
        "Hey! I’m here to help with your pharmacy questions."
      ]
    }
  ];
  

  // Handle user input and generate a response
  const handleUserInput = (event) => {
    setInput(event.target.value);
  };

  // Send message and bot response
  const sendMessage = () => {
    if (input.trim() === '') return;

    // Add user message to the conversation
    const userMessage = input;
    setMessages([...messages, { sender: 'user', text: userMessage }]);

    // Check if input matches any pattern in the responses array
    let botResponse = "Sorry, I didn't quite understand that.";
    for (let response of responses) {
      if (response.regex.test(userMessage)) {
        const randomReply = response.replies[Math.floor(Math.random() * response.replies.length)];
        botResponse = randomReply;
        break;
      }
    }

    // Add bot response to the conversation
    setMessages(prevMessages => [...prevMessages, { sender: 'bot', text: botResponse }]);
    setInput(''); // Clear input field
  };

  // Scroll to the bottom whenever new messages are added
  useEffect(() => {
    // Scroll to the bottom of the messages container
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]); // This effect runs whenever the messages state changes

  // Handle Enter key press for sending message
  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      sendMessage();
    }
  };
   
  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', padding: '20px', border: '1px solid #ccc', borderRadius: '10px' }}>
      <h3>Talk to us we can help!</h3>
      <div style={{ maxHeight: '400px', overflowY: 'auto', marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
        {messages.map((message, index) => (
          <div key={index} style={{ display: 'flex', justifyContent: message.sender === 'bot' ? 'flex-start' : 'flex-end', marginBottom: '10px' }}>
            <div style={{
              backgroundColor: message.sender === 'bot' ? '#f1f1f1' : '#4caf50',
              color: message.sender === 'bot' ? '#333' : '#fff',
              padding: '10px 20px',
              borderRadius: '20px',
              maxWidth: '70%', // Limiting width to avoid overly stretched messages
              wordWrap: 'break-word'
            }}>
              {message.text}
            </div>
          </div>
        ))}
        {/* Reference the end of the messages to scroll there automatically */}
        <div ref={messagesEndRef} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <input
          type="text"
          value={input}
          onChange={handleUserInput}
          onKeyDown={handleKeyDown}  // Listen for Enter key press
          placeholder="Hi, How can I help you?.."
          style={{ flex: 1, padding: '10px', borderRadius: '20px', border: '1px solid #ccc' }}
        />
        <button onClick={sendMessage} style={{ padding: '10px', marginLeft: '10px', backgroundColor: '#4caf50', color: '#fff', borderRadius: '20px', border: 'none' }}>
          Send Chat
        </button>
      </div>
    </div>
  );
};

export default ChatBot;