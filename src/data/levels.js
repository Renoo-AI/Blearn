export const levels = [
  // World 0: PayBall
  {
    id: "0.0",
    type: "interactive-lab",
    labComponent: "Challenge000",
    correctId: "b",
    worldId: 0,
    title: "Welcome to PayBall",
    difficulty: "Easy",
    xpReward: 10,
    lesson: "In ByteLearn, a 'vulnerability' is a mistake in how an app is built or used. 'Hacking' here means finding and fixing those fictional mistakes to keep people safe.",
    scenario: "You just landed a job defending PayBall. Your first task is to understand your goal.",
    task: "What is your primary mission at PayBall?",
    assistantMessage: "Welcome! Remember, we are here to build defenses, not to attack real systems.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "To steal money from fake accounts.", isCorrect: false },
      { id: 'b', text: "To spot security risks and choose the safest defensive actions.", isCorrect: true }
    ],
    explanation: "Exactly. Security is about understanding how things break so you can build them stronger.",
    hint: "Think about defense and protection."
  },
  {
    id: "0.1",
    worldId: 0,
    title: "Fake Login Trap",
    difficulty: "Easy",
    xpReward: 10,
    lesson: "Phishing is when an attacker creates a fake page to steal your password. They often use similar-looking domains to trick you.",
    scenario: "You receive an urgent text: 'PayBall: Your account is restricted. Verify here: payball-secure-login.com'",
    task: "Which action is safest?",
    assistantMessage: "Look closely at the link in the message. Does it match the official PayBall website?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Click the link and log in to fix the restriction.", isCorrect: false },
      { id: 'b', text: "Ignore the text and open the official PayBall app directly.", isCorrect: true }
    ],
    explanation: "The domain 'payball-secure-login.com' is fake. Attackers use urgency to make you panic and click without thinking.",
    hint: "If a bank texts you, should you use their link or go to their app yourself?"
  },
  {
    id: "0.2",
    worldId: 0,
    title: "Spend the Money?",
    difficulty: "Medium",
    xpReward: 15,
    lesson: "Authorization ensures a user is allowed to do something. You should only be able to spend money from your own wallet.",
    scenario: "A user tries to send $50. The app sends a request: `send_money(from_wallet: B, amount: 50)`. But the user is logged into wallet A.",
    task: "What should the PayBall server do?",
    assistantMessage: "Look at who is allowed to perform the action. In real systems, the server must verify ownership, not trust the app.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Process it, because the app sent the request.", isCorrect: false },
      { id: 'b', text: "Reject it. The server must verify that the logged-in user actually owns 'wallet B'.", isCorrect: true }
    ],
    explanation: "Never trust the client (the app). The server must always verify if the current user has permission to use the requested resource.",
    hint: "Can you write a check using someone else's checkbook?"
  },
  {
    id: "0.3",
    worldId: 0,
    title: "Reset Password Panic",
    difficulty: "Medium",
    xpReward: 15,
    lesson: "Account recovery systems can leak information. If a system says 'Email not found', an attacker knows who doesn't have an account.",
    scenario: "Someone tries to reset a password for 'ceo@company.com' on PayBall.",
    task: "Which response is the most secure for PayBall to display?",
    assistantMessage: "Think about what an attacker might learn if the system is too honest.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Error: That email is not registered with PayBall.", isCorrect: false },
      { id: 'b', text: "If that email is in our system, a reset link has been sent.", isCorrect: true }
    ],
    explanation: "Generic responses prevent 'user enumeration,' where attackers figure out which emails belong to valuable accounts.",
    hint: "Should PayBall confirm whether the CEO uses their app?"
  },
  {
    id: "0.4",
    worldId: 0,
    title: "Receipt Trick",
    difficulty: "Hard",
    xpReward: 20,
    lesson: "Screenshots can be easily faked using image editors or by altering web page code in the browser.",
    scenario: "A buyer sends you a screenshot showing they transferred $500 to your PayBall account and demands you ship the item immediately.",
    task: "What is your next step?",
    assistantMessage: "Visual proof is not system proof. Where is the real source of truth?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Ship the item since the screenshot looks authentic.", isCorrect: false },
      { id: 'b', text: "Log into your PayBall account and verify the funds have actually cleared in your balance.", isCorrect: true }
    ],
    explanation: "Never trust a screenshot as proof of payment. Always verify transactions directly within the trusted platform.",
    hint: "Anyone can edit a photo. What can't they edit?"
  },
  {
    id: "0.5",
    worldId: 0,
    title: "PayBall Final Fix",
    difficulty: "Hard",
    xpReward: 25,
    lesson: "Security requires multiple layers: safe login, strict server validation, and skeptical users.",
    scenario: "A user clicked a fake PayBall link, but typed a wrong password. The fake site said 'Try again.' The user got suspicious and stopped.",
    task: "What is the best defensive action the user should take next?",
    assistantMessage: "Even a failed attempt on a fake site is a warning sign. How do you protect the real account?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Nothing, the password was wrong so the attacker didn't get it.", isCorrect: false },
      { id: 'b', text: "Go to the real PayBall app and change their password just in case they use that wrong password elsewhere.", isCorrect: true }
    ],
    explanation: "If you interact with a phishing site, it's safest to assume any entered data is compromised and update your real credentials.",
    hint: "Is that 'wrong' password used on another website?"
  },

  // World 1: Awazoon
  {
    id: "1.0",
    type: "interactive-lab",
    labComponent: "Challenge006",
    correctId: "reviews",
    worldId: 1,
    title: "Awazoon Marketplace",
    difficulty: "Easy",
    xpReward: 10,
    lesson: "E-commerce apps have many moving parts: reviews, pricing, and seller profiles. Attackers look for the weakest link.",
    scenario: "You are reviewing the Awazoon product page architecture.",
    task: "Which of these is a common target for manipulation on shopping apps?",
    assistantMessage: "Think about what influences a buyer's decision the most.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "The color of the 'Buy' button.", isCorrect: false },
      { id: 'b', text: "Product reviews and ratings.", isCorrect: true }
    ],
    explanation: "Fake reviews are a massive problem, tricking users into buying poor quality or scam products.",
    hint: "What do you read before buying a product online?"
  },
  {
    id: "1.1",
    type: "interactive-lab",
    labComponent: "Challenge007",
    correctId: "b",
    worldId: 1,
    title: "Fake Seller",
    difficulty: "Medium",
    xpReward: 15,
    lesson: "Scammers create fake storefronts offering incredible deals, hoping users won't check their history.",
    scenario: "A brand new TV is listed for 90% off. The seller account is 1 day old and has zero reviews.",
    task: "What is the safest approach?",
    assistantMessage: "Scammers rely on greed overcoming caution.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Buy it immediately before it sells out.", isCorrect: false },
      { id: 'b', text: "Avoid the listing. It is almost certainly a scam.", isCorrect: true }
    ],
    explanation: "Extremely low prices from brand new, unrated sellers are classic indicators of e-commerce fraud.",
    hint: "If it looks too good to be true..."
  },
  {
    id: "1.2",
    type: "interactive-lab",
    labComponent: "Challenge008",
    correctId: "b",
    worldId: 1,
    title: "Coupon Bug",
    difficulty: "Hard",
    xpReward: 20,
    lesson: "Business logic vulnerabilities occur when the app's rules are implemented poorly, allowing users to exploit the system.",
    scenario: "A user applies a '10% off' coupon to their Awazoon cart. They intercept the app's network request and change it from `discount=10` to `discount=100`.",
    task: "How should the Awazoon server handle this?",
    assistantMessage: "Nice catch. The problem is not the page design — it is that the system trusts user-controlled data.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Give the user a 100% discount because that's what the request asked for.", isCorrect: false },
      { id: 'b', text: "The server must look up the coupon code in its database and apply the official discount, ignoring the user's `discount` value.", isCorrect: true }
    ],
    explanation: "Never trust the client to define prices or discounts. The server must be the ultimate authority on business logic.",
    hint: "Should the customer tell the cashier how much the discount is?"
  },
  {
    id: "1.3",
    type: "interactive-lab",
    labComponent: "Challenge009",
    correctId: "b",
    worldId: 1,
    title: "Order ID Problem",
    difficulty: "Hard",
    xpReward: 25,
    lesson: "IDOR (Insecure Direct Object Reference) happens when an app lets you access data just by guessing its ID number.",
    scenario: "You view your Awazoon receipt at `awazoon.com/orders/505`. You change the URL to `awazoon.com/orders/506`.",
    task: "What is the correct secure behavior for Awazoon?",
    assistantMessage: "Just because an order exists doesn't mean you should see it.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Show the receipt for order 506.", isCorrect: false },
      { id: 'b', text: "Check if the logged-in user owns order 506. If not, show an 'Access Denied' error.", isCorrect: true }
    ],
    explanation: "Access controls must verify ownership on every request, not just assume that knowing the ID means you have permission.",
    hint: "Should your apartment key open your neighbor's door?"
  },
  {
    id: "1.4",
    type: "interactive-lab",
    labComponent: "Challenge010",
    correctId: "b",
    worldId: 1,
    title: "Review Bomb",
    difficulty: "Medium",
    xpReward: 15,
    lesson: "Platforms must defend against automated abuse, like bots leaving hundreds of fake reviews.",
    scenario: "A seller tries to post 500 positive reviews on their own product within one hour.",
    task: "Which is the most effective defense mechanism?",
    assistantMessage: "How do you separate real buyers from automated bots?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Require users to solve a math problem.", isCorrect: false },
      { id: 'b', text: "Only allow reviews from accounts that have a 'Verified Purchase' for that specific item.", isCorrect: true }
    ],
    explanation: "Tying reviews to actual, verified financial transactions makes it extremely expensive and difficult to fake reviews at scale.",
    hint: "What proves that someone actually used the product?"
  },
  {
    id: "1.5",
    type: "interactive-lab",
    labComponent: "Challenge011",
    correctId: "b",
    worldId: 1,
    title: "Awazoon Checkout Defense",
    difficulty: "Hard",
    xpReward: 25,
    lesson: "Secure e-commerce requires protecting the entire flow: from viewing an item to final payment.",
    scenario: "During checkout, Awazoon needs to calculate shipping, apply taxes, and process the credit card.",
    task: "What is the safest architectural rule for this checkout flow?",
    assistantMessage: "Think about where the final, trusted calculation must happen.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Calculate the total in the mobile app so it's fast, then send the final total to the payment processor.", isCorrect: false },
      { id: 'b', text: "Calculate the final total securely on the Awazoon server, and have the server coordinate with the payment processor.", isCorrect: true }
    ],
    explanation: "If the app calculates the total, an attacker could manipulate the app to say the total is $0.01. The server must orchestrate sensitive logic.",
    hint: "Who do you trust to do the final math: the customer's phone, or the store's server?"
  },

  // World 2: Netflex
  {
    id: "2.0",
    type: "interactive-lab",
    labComponent: "Challenge012",
    correctId: "b",
    worldId: 2,
    title: "Netflex Login",
    difficulty: "Easy",
    xpReward: 10,
    lesson: "Login errors must be careful not to reveal too much information to attackers.",
    scenario: "A user tries logging into Netflex with a valid email but wrong password.",
    task: "Which error message is the most secure?",
    assistantMessage: "Don't help the attacker figure out which part they got right.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "'Incorrect password for this email.'", isCorrect: false },
      { id: 'b', text: "'Invalid email or password.'", isCorrect: true }
    ],
    explanation: "A generic message prevents attackers from confirming whether the email address exists in the Netflex database.",
    hint: "Should you tell them the email was correct?"
  },
  {
    id: "2.1",
    type: "interactive-lab",
    labComponent: "Challenge013",
    correctId: "b",
    worldId: 2,
    title: "Password Panic",
    difficulty: "Medium",
    xpReward: 15,
    lesson: "Long, unique passphrases are much stronger than short, complex passwords that get reused across sites.",
    scenario: "You need a new password for Netflex.",
    task: "Which is the strongest option?",
    assistantMessage: "Length is often a better defense against cracking than complex symbols.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "N3tfl3x!", isCorrect: false },
      { id: 'b', text: "blue-coffee-mug-dancing-slowly", isCorrect: true },
      { id: 'c', text: "Password123", isCorrect: false }
    ],
    explanation: "A passphrase is very long, making it mathematically incredibly hard for computers to guess, yet easier for humans to remember.",
    hint: "Which one would take a computer longer to guess?"
  },
  {
    id: "2.2",
    type: "interactive-lab",
    labComponent: "Challenge014",
    correctId: "a",
    worldId: 2,
    title: "Suspicious Login Alert",
    difficulty: "Medium",
    xpReward: 15,
    lesson: "Service providers send alerts when they detect unusual behavior, like a login from a new country.",
    scenario: "You receive an official Netflex email: 'New login from a TV in Paris.' You live in Tokyo.",
    task: "What is your immediate response?",
    assistantMessage: "Act quickly. If you didn't do it, someone else did.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Log into Netflex, change your password, and choose 'Sign out of all devices'.", isCorrect: true },
      { id: 'b', text: "Reply to the email asking who it is.", isCorrect: false }
    ],
    explanation: "An unauthorized login means your password is compromised. You must change it and invalidate the attacker's active session.",
    hint: "How do you kick an intruder out of your account?"
  },
  {
    id: "2.3",
    type: "interactive-lab",
    labComponent: "Challenge015",
    correctId: "b",
    worldId: 2,
    title: "Session Still Open",
    difficulty: "Hard",
    xpReward: 20,
    lesson: "Sessions keep you logged in without retyping your password. If a session token is stolen, the attacker is 'you'.",
    scenario: "You log into Netflex on a public hotel TV and forget to log out.",
    task: "How does the next guest watch movies on your account?",
    assistantMessage: "Think about what keeps the TV connected to your account.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "They use the hotel's remote.", isCorrect: false },
      { id: 'b', text: "The TV still has your valid 'session token' saved in its memory.", isCorrect: true }
    ],
    explanation: "Until you explicitly log out (which destroys the token), the device retains the authorization to act as you.",
    hint: "Why don't you have to type your password every single time you open the app?"
  },
  {
    id: "2.4",
    type: "interactive-lab",
    labComponent: "Challenge016",
    correctId: "a",
    worldId: 2,
    title: "Fake Subscription Page",
    difficulty: "Medium",
    xpReward: 15,
    lesson: "Phishing isn't just for logins; attackers create fake billing pages to steal credit card numbers.",
    scenario: "You get a text: 'Netflex billing failed. Update card: netflex-billing-update.com'",
    task: "What should you do?",
    assistantMessage: "Never trust links in urgent texts.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Go directly to netflex.com in your browser to check your billing status.", isCorrect: true },
      { id: 'b', text: "Click the link and enter your card to avoid losing access.", isCorrect: false }
    ],
    explanation: "Always navigate independently to the official service. Fake domains are designed to look identical to the real billing pages.",
    hint: "How can you check your billing status safely?"
  },
  {
    id: "2.5",
    type: "interactive-lab",
    labComponent: "Challenge017",
    correctId: "a",
    worldId: 2,
    title: "Netflex Account Lockdown",
    difficulty: "Hard",
    xpReward: 25,
    lesson: "Securing a compromised account requires a complete reset of all credentials and active sessions.",
    scenario: "A hacker has your Netflex password, is currently watching a movie on your account, and you just realized it.",
    task: "What is the correct order of operations to lock them out?",
    assistantMessage: "If you just change the lock, the person already inside the house is still inside.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "1. Change password. 2. Sign out of all active devices.", isCorrect: true },
      { id: 'b', text: "1. Sign out of all active devices. 2. Do nothing else.", isCorrect: false }
    ],
    explanation: "You must change the password so they can't get back in, AND kill the active sessions so they are immediately kicked out.",
    hint: "Do you need to kick them out AND change the locks?"
  }
];

// World 3: BlueBank
levels.push(
  {
    id: "3.0",
    type: "interactive-lab",
    labComponent: "Challenge018",
    correctId: "a",
    worldId: 3,
    title: "BlueBank System Map",
    difficulty: "Easy",
    xpReward: 10,
    lesson: "In web apps, the 'Client' is the app on your phone or browser. The 'Server' is the bank's central computer. The Client can be easily manipulated by attackers.",
    scenario: "You are designing the architecture for the BlueBank mobile app.",
    task: "Which side of the system must be treated as untrusted?",
    assistantMessage: "Think about which part of the system is in the hands of the potential attacker.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "The Server (The bank's computers).", isCorrect: false },
      { id: 'b', text: "The Client (The user's mobile app).", isCorrect: true }
    ],
    explanation: "Attackers have full control over their devices. They can modify the app, change network requests, and bypass UI restrictions.",
    hint: "Whose phone is it?"
  },
  {
    id: "3.1",
    type: "interactive-lab",
    labComponent: "Challenge019",
    correctId: "b",
    worldId: 3,
    title: "Form Guard",
    difficulty: "Medium",
    xpReward: 15,
    lesson: "Because the Client is untrusted, all data it sends must be validated again on the Server.",
    scenario: "The BlueBank app prevents you from typing letters into the 'Transfer Amount' box.",
    task: "Is this enough to prevent a hacker from sending letters instead of numbers?",
    assistantMessage: "Can a hacker bypass the app's text box entirely?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Yes, the app's UI blocks it.", isCorrect: false },
      { id: 'b', text: "No, a hacker can send data directly to the server API, bypassing the app. The server must validate the input too.", isCorrect: true }
    ],
    explanation: "Client-side validation is just for user convenience. Server-side validation is for security.",
    hint: "What if they don't use the app, but talk directly to the server?"
  },
  {
    id: "3.2",
    type: "interactive-lab",
    labComponent: "Challenge020",
    correctId: "a",
    worldId: 3,
    title: "Admin Door",
    difficulty: "Hard",
    xpReward: 20,
    lesson: "Permissions and roles must never be determined by the client.",
    scenario: "A BlueBank network request looks like this: `POST /api/settings { theme: 'dark', isAdmin: false }`",
    task: "What is the critical security flaw here?",
    assistantMessage: "Why is the app telling the server who it is?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "The app is deciding the user's role. An attacker could change the request to `isAdmin: true`.", isCorrect: true },
      { id: 'b', text: "Dark theme uses too much battery.", isCorrect: false }
    ],
    explanation: "The server should look up the user's role in its own secure database using their session token, never trusting the client's assertion.",
    hint: "Should the customer tell the bank manager what their account balance is?"
  },
  {
    id: "3.3",
    type: "interactive-lab",
    labComponent: "Challenge021",
    correctId: "a",
    worldId: 3,
    title: "Query Safety",
    difficulty: "Hard",
    xpReward: 25,
    lesson: "When user input is mixed directly into database commands, attackers can trick the database into running malicious code (SQL Injection).",
    scenario: "BlueBank's server code looks for a user: `SELECT * FROM users WHERE username = '` + userInput + `'`",
    task: "Why is this dangerous, conceptually?",
    assistantMessage: "What if the user types something that looks like a database command?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "The database might interpret the user's input as an executable command instead of just data.", isCorrect: true },
      { id: 'b', text: "It's too slow.", isCorrect: false }
    ],
    explanation: "This is SQL Injection. To fix it, developers use 'parameterized queries' which strictly separate the command structure from the user data.",
    hint: "What if the user's name was a command to delete the database?"
  },
  {
    id: "3.4",
    type: "interactive-lab",
    labComponent: "Challenge022",
    correctId: "b",
    worldId: 3,
    title: "Transaction Confirmation",
    difficulty: "Medium",
    xpReward: 15,
    lesson: "High-risk actions require extra verification to ensure the user intended to do it, and their session wasn't hijacked.",
    scenario: "A user clicks 'Transfer $10,000'.",
    task: "What is the safest flow for BlueBank?",
    assistantMessage: "Is clicking a button once enough for a massive transfer?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Transfer it immediately to save time.", isCorrect: false },
      { id: 'b', text: "Require a 'step-up' authentication, like entering a password or a 2FA code, before completing the transfer.", isCorrect: true }
    ],
    explanation: "Step-up authentication confirms intent and presence, protecting against accidentally clicking, or someone borrowing an unlocked phone.",
    hint: "Would you want your bank to double-check before sending all your money?"
  },
  {
    id: "3.5",
    type: "interactive-lab",
    labComponent: "Challenge023",
    correctId: "a",
    worldId: 3,
    title: "BlueBank Defense Review",
    difficulty: "Hard",
    xpReward: 25,
    lesson: "A secure banking system validates input, enforces server-side authorization, and requires intent for sensitive actions.",
    scenario: "You are auditing a new 'Quick Pay' feature that lets users send money by just tapping a name in the app.",
    task: "Which combination of defenses is essential for Quick Pay?",
    assistantMessage: "Combine everything you've learned about BlueBank.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Server validates amount > 0, server verifies sender owns the account, and app requires FaceID for large amounts.", isCorrect: true },
      { id: 'b', text: "App validates amount > 0, app checks sender account, fast processing.", isCorrect: false }
    ],
    explanation: "This combines input validation, authorization, and step-up authentication.",
    hint: "Where must validation and authorization happen?"
  }
);

// World 4: Chattr
levels.push(
  {
    id: "4.0",
    type: "interactive-lab",
    labComponent: "Challenge024",
    correctId: "b",
    worldId: 4,
    title: "Chattr Safety Tour",
    difficulty: "Easy",
    xpReward: 10,
    lesson: "Social apps are prime targets for Social Engineering—tricking humans instead of hacking computers.",
    scenario: "You just joined Chattr. You see links, images, and friend requests.",
    task: "What is the biggest vulnerability in a social app?",
    assistantMessage: "Security isn't always about code.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "The server speed.", isCorrect: false },
      { id: 'b', text: "Human trust. Attackers exploit emotions like fear, curiosity, or helpfulness.", isCorrect: true }
    ],
    explanation: "Social engineering relies on manipulating human psychology rather than technical hacking.",
    hint: "Who is easier to trick: a server or a person?"
  },
  {
    id: "4.1",
    type: "interactive-lab",
    labComponent: "Challenge025",
    correctId: "b",
    worldId: 4,
    title: "Fake Support",
    difficulty: "Medium",
    xpReward: 15,
    lesson: "Impersonation is a common social engineering tactic. Always verify identities.",
    scenario: "An account named `Chattr_Admin_System` messages you: 'We detected unusual activity. Send your password to verify ownership.'",
    task: "What is the correct action?",
    assistantMessage: "Would a real system administrator need your password?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Reply with a fake password to see what they do.", isCorrect: false },
      { id: 'b', text: "Report and block them. Legitimate support will NEVER ask for your password.", isCorrect: true }
    ],
    explanation: "System administrators have their own tools to fix accounts; they do not need your password.",
    hint: "Does a mechanic need your car keys if they are just looking at the engine computer?"
  },
  {
    id: "4.2",
    type: "interactive-lab",
    labComponent: "Challenge026",
    correctId: "a",
    worldId: 4,
    title: "The Attachment",
    difficulty: "Medium",
    xpReward: 15,
    lesson: "Malware is often hidden inside seemingly harmless files sent by compromised accounts.",
    scenario: "Your best friend sends you a message: 'Look at this funny game!' with a file `game.zip`.",
    task: "Should you open it?",
    assistantMessage: "Even friends can have their accounts taken over.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "No. You should verify with them out-of-band (e.g., call them) to see if they actually sent it.", isCorrect: true },
      { id: 'b', text: "Yes, it's from your best friend.", isCorrect: false }
    ],
    explanation: "Compromised accounts automatically send malware to all their contacts. Always verify unusual attachments.",
    hint: "Did they sound like themselves when they sent it?"
  },
  {
    id: "4.3",
    type: "interactive-lab",
    labComponent: "Challenge027",
    correctId: "a",
    worldId: 4,
    title: "Privacy Switches",
    difficulty: "Medium",
    xpReward: 20,
    lesson: "Oversharing information allows attackers to build convincing social engineering profiles against you.",
    scenario: "You are checking your Chattr profile settings.",
    task: "Which information should be kept private or strictly limited to close friends?",
    assistantMessage: "What information could someone use to pretend to be your bank?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Your phone number, home address, and birth date.", isCorrect: true },
      { id: 'b', text: "Your favorite movie.", isCorrect: false }
    ],
    explanation: "This sensitive data can be used for identity theft or to bypass security questions on other accounts.",
    hint: "What do banks usually ask you to confirm your identity?"
  },
  {
    id: "4.4",
    type: "interactive-lab",
    labComponent: "Challenge028",
    correctId: "b",
    worldId: 4,
    title: "2FA Code Trap",
    difficulty: "Hard",
    xpReward: 25,
    lesson: "Two-Factor Authentication (2FA) is useless if you hand the code directly to the attacker.",
    scenario: "You get a text with a Chattr 2FA code. Immediately, a friend messages you on Chattr: 'Hey, I accidentally put your number in for my login, can you send me that code?'",
    task: "What is happening here?",
    assistantMessage: "Why would their login send a code to YOUR phone?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Your friend made a typo. Send them the code.", isCorrect: false },
      { id: 'b', text: "The 'friend' is an attacker who already has your password. They triggered a login on YOUR account and are trying to trick you into giving them the 2FA code to get in.", isCorrect: true }
    ],
    explanation: "This is a very common bypass for SMS 2FA. Never share verification codes with anyone.",
    hint: "The code is for YOUR account."
  },
  {
    id: "4.5",
    type: "interactive-lab",
    labComponent: "Challenge029",
    correctId: "a",
    worldId: 4,
    title: "Chattr Incident Response",
    difficulty: "Hard",
    xpReward: 25,
    lesson: "When an account is compromised, you must contain the threat and warn others.",
    scenario: "You realize your Chattr account was sending malicious links while you were asleep.",
    task: "What is your immediate response plan?",
    assistantMessage: "Stop the bleeding, fix the door, warn the neighbors.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Change password, force logout of all sessions, enable 2FA, and post a warning to your friends.", isCorrect: true },
      { id: 'b', text: "Just delete the bad messages.", isCorrect: false }
    ],
    explanation: "You must secure the account, kick the attacker out, harden the security (2FA), and mitigate the social damage.",
    hint: "Is deleting the messages enough to stop the attacker from sending more?"
  }
);

// World 5: CloudBox & Terminal City
levels.push(
  {
    id: "5.0",
    type: "interactive-lab",
    labComponent: "Challenge030",
    correctId: "b",
    worldId: 5,
    title: "CloudBox Access",
    difficulty: "Easy",
    xpReward: 10,
    lesson: "The Principle of Least Privilege means giving users only the minimum access they need to do their job.",
    scenario: "You are sharing a folder of finished, approved marketing designs on CloudBox with the sales team.",
    task: "What permission level should the sales team get?",
    assistantMessage: "Do they need to change the designs, or just look at them?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Editor (Read and Write)", isCorrect: false },
      { id: 'b', text: "Viewer (Read Only)", isCorrect: true }
    ],
    explanation: "Since they only need to view the files, giving them edit access creates unnecessary risk of accidental deletion or modification.",
    hint: "What happens if someone accidentally presses 'Delete'?"
  },
  {
    id: "5.1",
    type: "interactive-lab",
    labComponent: "Challenge031",
    correctId: "b",
    worldId: 5,
    title: "Public Link Problem",
    difficulty: "Medium",
    xpReward: 15,
    lesson: "Public links can be accessed by anyone who finds them, often through search engines or forwarded emails.",
    scenario: "An HR employee creates a link to a file containing employee salaries. The link is set to 'Anyone with the link can view'.",
    task: "Why is this a severe security risk?",
    assistantMessage: "Is a secret link really a secret?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "The link might expire too soon.", isCorrect: false },
      { id: 'b', text: "There is no authentication. If the link is leaked, anyone in the world can see the salaries.", isCorrect: true }
    ],
    explanation: "Sensitive data should never be shared via public links. It must require explicit user authentication.",
    hint: "What if they accidentally paste the link into a public chat?"
  },
  {
    id: "5.2",
    type: "interactive-lab",
    labComponent: "Challenge032",
    correctId: "a",
    worldId: 5,
    title: "Permission Check",
    difficulty: "Medium",
    xpReward: 20,
    lesson: "In system environments (Terminal City), files have read (r), write (w), and execute (x) permissions.",
    scenario: "You find a critical configuration file containing database passwords. Its permissions allow anyone on the server to 'read' it.",
    task: "What should you do?",
    assistantMessage: "Should everyone in the building have the key to the safe?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Restrict the permissions so only the system administrator (Owner) can read it.", isCorrect: true },
      { id: 'b', text: "Leave it alone, it's just a config file.", isCorrect: false }
    ],
    explanation: "Files containing secrets must be tightly restricted to only the service or user account that absolutely needs them.",
    hint: "Who actually needs to know the database password?"
  },
  {
    id: "5.3",
    type: "interactive-lab",
    labComponent: "Challenge033",
    correctId: "a",
    worldId: 5,
    title: "Log Detective",
    difficulty: "Hard",
    xpReward: 20,
    lesson: "Logs record events in a system. Defenders analyze logs to spot attacks like brute-force guessing.",
    scenario: "You review the server logs: \n`08:01 Failed login admin`\n`08:01 Failed login admin`\n`08:01 Failed login admin` (repeated 500 times in one minute).",
    task: "What is happening?",
    assistantMessage: "Can a human type that fast?",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "A brute-force or credential stuffing attack by an automated bot.", isCorrect: true },
      { id: 'b', text: "The admin forgot their password and is typing very quickly.", isCorrect: false }
    ],
    explanation: "High-frequency failed logins indicate an automated attack trying many passwords. Rate-limiting or IP blocking can stop this.",
    hint: "500 times in one minute is about 8 times per second."
  },
  {
    id: "5.4",
    type: "interactive-lab",
    labComponent: "Challenge034",
    correctId: "b",
    worldId: 5,
    title: "Safe Terminal",
    difficulty: "Hard",
    xpReward: 25,
    lesson: "Running commands as a superuser ('root') is dangerous. One mistake can destroy the system.",
    scenario: "You need to read a log file. You have a normal user account.",
    task: "What is the safest approach in Terminal City?",
    assistantMessage: "Use only the power you need.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Log in completely as the 'root' superuser to do all your daily tasks, just in case you need permissions.", isCorrect: false },
      { id: 'b', text: "Log in as your normal user, and use 'sudo' only for specific commands that require temporary elevation.", isCorrect: true }
    ],
    explanation: "This limits the potential damage of mistakes or malicious scripts running under your account.",
    hint: "Do you drive a tank to the grocery store?"
  },
  {
    id: "5.5",
    type: "interactive-lab",
    labComponent: "Challenge035",
    correctId: "a",
    worldId: 5,
    title: "Final System Review",
    difficulty: "Hard",
    xpReward: 50,
    lesson: "Cybersecurity is about defense in depth—combining safe code, secure architecture, and user awareness.",
    scenario: "An attacker sends a phishing email to an admin, steals their password, logs in, and tries to download the user database.",
    task: "What combination of ByteLearn concepts would have stopped this attack?",
    assistantMessage: "Think of all the layers you've built across the 5 worlds.",
    type: "interactive-lab",
    labComponent: "Challenge001",
    correctId: "domain",
    _options: [
      { id: 'a', text: "Awareness training (stops phishing) + 2FA (stops stolen password) + Least Privilege (admin account shouldn't have access to download the whole DB directly).", isCorrect: true },
      { id: 'b', text: "A stronger password and a faster server.", isCorrect: false }
    ],
    explanation: "Excellent! Defense in depth means multiple layers of security. If one fails, the next one stops the attacker. You have completed Season 1!",
    hint: "Which option uses multiple layers of defense?"
  }
);
