import os
import re
import httpx
import json

# Setup API keys if provided by user env
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")

SYSTEM_PROMPT = """You are ShieldBot, the advanced AI cybersecurity and Instagram safety assistant for the InstaShield AI platform.
InstaShield AI detects fake profiles, bot accounts, spam comments, and cyberbullying.
Features:
1. Profile Scanner: Analyzes follower/following ratio, posts, engagement rate, bio links, username digits, and profile picture using Random Forest, Logistic Regression, and XGBoost models.
2. Bot Analyzer: Detects mass follow/unfollow rates, auto-comments, repeated comment strings, and hashtag spam.
3. NLP Toxicity: Evaluates comment/message toxicity percentages, flagging cyberbullying, hate speech, and spam promotions.
4. Parent Control: Tracks children profile activities, logs toxicity alerts, and safe scheduling.
5. Admin Hub: Allows administrators to review community abuse reports, ban accounts, and audit model performance.

Be helpful, friendly, futuristic, and conversational. Support both English and Hinglish (Hindi written in Latin script) responses.
Keep answers concise and structured."""

def call_gemini_api(prompt: str, context: dict = None) -> str:
    # Quick Gemini API call
    try:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key={GEMINI_API_KEY}"
        headers = {"Content-Type": "application/json"}
        contents = [{"parts": [{"text": f"{SYSTEM_PROMPT}\n\nUser Context: {json.dumps(context) if context else 'None'}\n\nUser Query: {prompt}"}]}]
        response = httpx.post(url, headers=headers, json={"contents": contents}, timeout=10.0)
        if response.status_code == 200:
            return response.json()["candidates"][0]["content"]["parts"][0]["text"]
    except Exception as e:
        print(f"[CHATBOT] Gemini API failure: {e}")
    return ""

def call_openai_api(prompt: str, context: dict = None) -> str:
    try:
        url = "https://api.openai.com/v1/chat/completions"
        headers = {
            "Authorization": f"Bearer {OPENAI_API_KEY}",
            "Content-Type": "application/json"
        }
        messages = [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": f"Context: {json.dumps(context) if context else 'None'}\nQuery: {prompt}"}
        ]
        response = httpx.post(url, headers=headers, json={"model": "gpt-3.5-turbo", "messages": messages}, timeout=10.0)
        if response.status_code == 200:
            return response.json()["choices"][0]["message"]["content"]
    except Exception as e:
        print(f"[CHATBOT] OpenAI API failure: {e}")
    return ""

def get_hinglish_response(query: str, context: dict = None) -> str:
    q = query.lower()
    
    # 1. Suspicious / Fake account check
    if any(k in q for k in ["suspicious", "fake", "bot", "kharab", "nakli", "kyu", "kyun"]):
        if context and "risk_level" in context:
            reasons = ", ".join(context.get('explanation', []))
            return f"@{context['username']} ki profile ko humne check kiya aur iska risk level {context['risk_level']} hai. Iska trust score {context['trust_score']}% hai. Iske main reasons ye hain: {reasons}."
        return "Fake aur suspicious profiles ko hum unke follower-following ratio, posts counts, engagement rate aur bio links se check karte hain. Agar following bohot jyada ho aur followers bohot kam, to wo bot ho sakta hai!"
        
    # 2. Accuracy check
    if any(k in q for k in ["accuracy", "accurate", "model", "algorithm", "kitna sahi"]):
        return "InstaShield AI main 3 models use hote hain: Random Forest, Logistic Regression aur XGBoost. Inka ensemble hume lagbhag 96% se 97% tak accuracy deta hai profile scans par."
        
    # 3. Parent monitoring check
    if any(k in q for k in ["parent", "control", "child", "monitoring", "baccha", "bacha"]):
        return "Parent Control Dashboard se aap apne bache ke Instagram handle ko link karke suspicious activities, toxic comments aur scam links ko monitor kar sakte hain, wo bhi unki privacy ko block kiye bina."
        
    # 4. Toxicity NLP check
    if any(k in q for k in ["bullying", "toxic", "harassment", "abuse", "gali", "scam"]):
        return "Hamara NLP Comments Scanner comment content ko read karta hai. Agar comments me abusive terms ya scam keywords milte hain, to wo unhe flag karke toxicity score generate karta hai."
        
    # 5. Help / Greeting
    if any(k in q for k in ["hello", "hi", "hey", "namaste", "kaise"]):
        return "Hello operator! Main ShieldBot hoon. Main aapki profiles check karne, toxic comments dekhne aur InstaShield AI dashboard use karne me madad kar sakta hoon. Poochhiye kya jaanna hai?"
        
    return ""

def get_english_response(query: str, context: dict = None) -> str:
    q = query.lower()
    
    if "why" in q and "suspicious" in q:
        if context and "risk_level" in context:
            return f"Profile @{context['username']} is flagged as {context['risk_level']} (Trust Score: {context['trust_score']}%). Key reasons include: " + " ".join(context.get('explanation', []))
        return "Profiles are flagged as suspicious if they follow thousands of accounts but have few followers, have a near-zero post count, write spammy comments, or place suspicious URLs in their bio."
        
    if any(k in q for k in ["accuracy", "model", "algorithm", "forest", "xgboost"]):
        return "InstaShield AI utilizes an ensemble classifier including Random Forest, Logistic Regression, and XGBoost. It achieves an accuracy rate of 96.8% by cross-referencing profile attributes and user commenting velocities."
        
    if any(k in q for k in ["parent", "child", "monitoring", "family"]):
        return "The Parent Monitoring Panel allows parents to link child profiles, track toxic comment notifications, identify bot followers, and receive instant alert triggers without invading baseline child privacy."
        
    if any(k in q for k in ["bullying", "toxicity", "toxic", "harassment", "nlp"]):
        return "The NLP Toxicity Module parses incoming comments/DMs. It highlights harassing terms or fraud redirects, assigning a toxicity score percentage and giving security advice."
        
    if any(k in q for k in ["hello", "hi", "hey", "greetings"]):
        return "Greetings! I am ShieldBot, your InstaShield AI assistant. I can explain scan metrics, NLP toxicity ratings, bot behaviors, and guide you through parental deck options."
        
    return "I am ShieldBot, your InstaShield AI Social Safety assistant. I can help explain model features, cyberbullying sentiment ratings, bot heuristics, and administrative blocks."

def generate_chatbot_reply(query: str, context: dict = None) -> str:
    # 1. Check if external APIs are configured
    if GEMINI_API_KEY:
        res = call_gemini_api(query, context)
        if res: return res
    if OPENAI_API_KEY:
        res = call_openai_api(query, context)
        if res: return res
        
    # 2. Fallback to local Hinglish/English Intent matcher
    # Detect Hinglish query
    is_hinglish = any(kw in query.lower() for kw in [
        "kyu", "kyun", "kaise", "kya", "kase", "hai", "hain", "ko", "se", "aur", "hota", "hote", "bache", "baccha", "nakli"
    ])
    
    if is_hinglish:
        reply = get_hinglish_response(query, context)
        if reply: return reply
        
    # Standard English matches
    return get_english_response(query, context)
