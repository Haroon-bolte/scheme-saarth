Build a modern, responsive web frontend for an AI system called **"Scheme Saarthi"** — an agentic assistant that helps Indian citizens understand government welfare schemes, check eligibility, diagnose rejections, and plan next steps.

IMPORTANT: Backend API already exists. This is frontend-only.

TECH STACK:

- React (Vite)
- Tailwind CSS
- Functional components
- Clean modular structure
- No backend implementation

THEME & DESIGN:

- Friendly, trustworthy government-style UI
- Color palette: saffron/orange, deep blue, white
- Soft shadows, rounded cards, clean typography
- Modern but warm look (not corporate cold)
- Mobile-first responsive design
- Large readable text for non-tech users

BASE API ENDPOINT:

POST http://127.0.0.1:8000/api/v1/chat/

Request body format:
{
"query_text": string,
"query_type": "general | eligibility | rejection | documents",
"context_documents": []
}

The API returns structured fields:

- understanding
- likely_reasoning
- problems_found
- next_steps
- document_check
- confidence

Display each field in separate styled sections.

---

### 1. HEADER / NAVBAR

- Logo text: "Scheme Saarthi"
- Tagline: "Your AI Guide to Government Schemes"
- Navigation links:
  Home | Chat | Check Eligibility | Documents | Profile | About
- Sticky top navigation
- Mobile hamburger menu

---

### 2. HOME PAGE

Hero Section:

- Title: "Find the Right Government Benefits — Instantly"
- Subtitle explaining AI assistance
- Primary button: "Start Chatting"
- Secondary button: "Check Eligibility"

Quick Action Cards (grid):

- Check Eligibility
- Why Was My Application Rejected?
- What Documents Do I Need?
- Find Schemes for Me

Each card navigates to relevant page.

---

### 3. CHAT PAGE (PRIMARY FEATURE)

ChatGPT-style interface:

Layout:

- AI messages on left
- User messages on right
- Scrollable conversation area
- Input box fixed at bottom
- Send button + Enter key support
- Loading spinner while waiting

When user sends message:

Send POST request to API with:
{
"query_text": user_input,
"query_type": "general",
"context_documents": []
}

Display response as structured cards:

- Understanding
- Likely Reasoning
- Problems Found
- Next Steps
- Document Check
- Confidence (badge style)

Add option to clear chat.

---

### 4. ELIGIBILITY CHECK PAGE

Form fields:

- Age
- Gender (dropdown)
- State (dropdown of Indian states)
- Occupation
- Annual Income
- Landholding (hectares)
- Category (SC/ST/OBC/General)

Submit button: "Check Eligibility"

On submit:

- Convert form data into natural language query
- Send to API with query_type = "eligibility"
- Display structured result below form

---

### 5. DOCUMENT ANALYSIS PAGE

Features:

- Drag-and-drop file upload area
- Support multiple files
- Show file names after selection
- Button: "Analyze Documents"

On click:
Send query like:
"I have uploaded Aadhaar, income certificate and ration card. Are these sufficient?"

Use query_type = "documents"

Display checklist result in cards.

---

### 6. USER PROFILE PAGE (IMPORTANT)

Store data locally using browser localStorage.

Profile Form Fields:

- Full Name
- Age
- Gender
- State
- District
- Occupation
- Annual Income
- Landholding
- Category
- Phone Number

Features:

- Save Profile button
- Edit Profile functionality
- Load saved data on page open
- Success message on save
- Privacy note:
  "Your data is stored locally on this device."

Quick Action Button:
"Check Eligibility Using My Profile"

On click:

- Generate query from saved data
- Send to API with query_type = "eligibility"

---

### 7. ABOUT PAGE

Explain:

- Purpose of Scheme Saarthi
- Problem being solved
- Built for hackathon
- Team placeholder

---

### 8. FOOTER

Include:

- About text
- Contact placeholder
- GitHub link placeholder
- Copyright
- "Built for Hackathon"

---

### UX REQUIREMENTS

- Smooth animations and hover effects
- Card-based layout
- Accessible for low digital literacy users
- High contrast for readability
- Friendly icons
- Works on mobile, tablet, desktop

---

### OUTPUT REQUIREMENTS

Provide:

- Complete runnable React project code
- Component structure
- Tailwind configuration
- Instructions to install dependencies
- Command to run locally

Do NOT use mock data. All interactions must call the API.
