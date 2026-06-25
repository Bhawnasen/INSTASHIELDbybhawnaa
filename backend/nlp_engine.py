import re

# Toxicity and Scam Lexicons
TOXIC_WORDS = [
    "idiot", "loser", "jerk", "fool", "dumb", "ugly", "fat", "pathetic", 
    "hate", "kill", "die", "garbage", "trash", "retard", "scum", "bitch",
    "fucking", "asshole", "dick", "bastard"
]

SCAM_WORDS = [
    "cashback", "crypto", "bitcoin", "forex", "binary options", "make money",
    "earn from home", "investment", "giveaway", "free gift", "claim now",
    "click link", "whatsapp me", "telegram channel", "dm to buy", "cheap followers",
    "viagra", "lottery", "winner", "cash prize", "double your money"
]

SUSPICIOUS_DOMAINS = [
    r"\.xyz", r"\.click", r"\.ru", r"\.club", r"\.info", r"\.win", r"\.top",
    r"bit\.ly", r"tinyurl\.com", r"cutt\.ly", r"t\.co"
]

def analyze_text_toxicity(text: str) -> dict:
    text_lower = text.lower()
    
    flagged_toxic = []
    flagged_scam = []
    flagged_link = []
    
    # 1. Toxic/Bullying analysis
    for word in TOXIC_WORDS:
        # Match word bounds to prevent false positives in words like "integrate" for "gate"
        pattern = r"\b" + re.escape(word) + r"\b"
        if re.search(pattern, text_lower):
            flagged_toxic.append(word)
            
    # 2. Scam/Fraud analysis
    for word in SCAM_WORDS:
        if word in text_lower:
            flagged_scam.append(word)
            
    # 3. URL and link detection
    url_pattern = r"https?://[^\s]+"
    urls = re.findall(url_pattern, text_lower)
    
    for url in urls:
        is_suspicious_domain = False
        for domain in SUSPICIOUS_DOMAINS:
            if re.search(domain, url):
                is_suspicious_domain = True
                break
        if is_suspicious_domain:
            flagged_link.append(url)
            
    # Calculate toxicity and risk metrics
    total_words = len(text.split()) if len(text.split()) > 0 else 1
    toxic_hits = len(flagged_toxic)
    scam_hits = len(flagged_scam)
    link_hits = len(flagged_link)
    
    # Toxicity percentage calculation
    # Heavy weighting to swear/hate words
    toxicity_score = min(((toxic_hits * 35) + (scam_hits * 10)) / total_words, 1.0) * 100
    if toxic_hits > 0:
        toxicity_score = max(toxicity_score, 40.0) # Baseline toxic score if words are present
    if toxic_hits > 3:
        toxicity_score = max(toxicity_score, 85.0)
        
    # Classify category
    if flagged_link and flagged_scam:
        category = "Scam/Fraud Link"
        risk_level = "High Risk"
    elif flagged_scam:
        category = "Scam/Spam Promotion"
        risk_level = "Suspicious"
    elif toxic_hits > 2:
        category = "Severe Cyberbullying/Harassment"
        risk_level = "High Risk"
    elif toxic_hits > 0:
        category = "Toxic Comment"
        risk_level = "Suspicious"
    else:
        category = "Safe"
        risk_level = "Safe"
        
    # Recommendations
    recommendations = []
    if category == "Severe Cyberbullying/Harassment":
        recommendations.append("Immediately report the comment/account to Instagram.")
        recommendations.append("Restrict or block the user from interacting with your profile.")
        recommendations.append("Keep screenshot evidence of the exchange in case of persistent harassment.")
    elif category == "Toxic Comment":
        recommendations.append("Consider turning on 'Hidden Words' in Instagram Privacy Settings.")
        recommendations.append("Ignore or delete the comment to avoid engagement traps.")
    elif category == "Scam/Fraud Link" or category == "Scam/Spam Promotion":
        recommendations.append("DO NOT click on any links provided. They may lead to credential-phishing pages.")
        recommendations.append("Report the account for spam/scam promotion.")
        recommendations.append("Block the account immediately to prevent direct messaging scams.")
    else:
        recommendations.append("No active safety threats identified. Profile interactions appear clean.")
        
    return {
        "text": text,
        "toxicity_score": round(toxicity_score, 1),
        "category": category,
        "risk_level": risk_level,
        "flagged_toxic_words": flagged_toxic,
        "flagged_scam_words": flagged_scam,
        "suspicious_links": flagged_link,
        "is_toxic": toxicity_score > 30.0,
        "recommendations": recommendations
    }
