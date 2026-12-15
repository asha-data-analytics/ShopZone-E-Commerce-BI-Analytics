
document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // SHOPZONE - PROFESSIONAL AI ROBOT
    // =========================================

    function createRobot(id) {
        return `
        <svg class="sz-robot" viewBox="0 0 240 300"
             xmlns="http://www.w3.org/2000/svg"
             role="img" aria-label="ShopZone AI robot">

            <defs>
                <linearGradient id="body-${id}" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="45%" stop-color="#e9e1ff"/>
                    <stop offset="100%" stop-color="#9274d0"/>
                </linearGradient>

                <linearGradient id="purple-${id}" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#bd9aff"/>
                    <stop offset="50%" stop-color="#8251df"/>
                    <stop offset="100%" stop-color="#452080"/>
                </linearGradient>

                <linearGradient id="face-${id}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#30204e"/>
                    <stop offset="100%" stop-color="#100a20"/>
                </linearGradient>

                <radialGradient id="shine-${id}">
                    <stop offset="0%" stop-color="#ffffff" stop-opacity=".9"/>
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
                </radialGradient>

                <filter id="glow-${id}" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur stdDeviation="3" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>

                <filter id="shadow-${id}" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="5"/>
                </filter>
            </defs>

            <ellipse cx="120" cy="278" rx="65" ry="9"
                     fill="#38245C" opacity=".20"
                     filter="url(#shadow-${id})"/>

            <g class="sz-robot-body">

                <g class="sz-antenna">
                    <path d="M120 42 V20"
                          stroke="#7040ce" stroke-width="5"
                          stroke-linecap="round"/>
                    <circle cx="120" cy="15" r="8"
                            fill="#a77aff"
                            filter="url(#glow-${id})"/>
                    <circle cx="117" cy="12" r="3" fill="white"/>
                </g>

                <g class="sz-head">

                    <rect x="34" y="55" width="29" height="76"
                          rx="14" fill="url(#purple-${id})"/>
                    <rect x="177" y="55" width="29" height="76"
                          rx="14" fill="url(#purple-${id})"/>

                    <rect x="40" y="73" width="12" height="35"
                          rx="6" fill="#d9caff"/>
                    <rect x="188" y="73" width="12" height="35"
                          rx="6" fill="#d9caff"/>

                    <rect x="48" y="35" width="144" height="116"
                          rx="42"
                          fill="url(#body-${id})"
                          stroke="#7655a5" stroke-width="3"/>

                    <ellipse cx="83" cy="51" rx="29" ry="11"
                             fill="url(#shine-${id})" opacity=".8"/>

                    <rect x="61" y="51" width="118" height="85"
                          rx="29" fill="url(#face-${id})"/>

                    <g class="sz-eyes">
                        <g>
                            <ellipse cx="92" cy="88" rx="9" ry="12"
                                     fill="#ad8aff"
                                     filter="url(#glow-${id})"/>
                            <circle cx="89" cy="83" r="3" fill="white"/>
                        </g>

                        <g>
                            <ellipse cx="148" cy="88" rx="9" ry="12"
                                     fill="#ad8aff"
                                     filter="url(#glow-${id})"/>
                            <circle cx="145" cy="83" r="3" fill="white"/>
                        </g>
                    </g>

                    <path class="sz-mouth"
                          d="M98 111 Q120 130 142 111"
                          fill="none" stroke="#c6a5ff"
                          stroke-width="4"
                          stroke-linecap="round"/>

                    <circle cx="77" cy="108" r="4"
                            fill="#9d70ef" opacity=".7"/>
                    <circle cx="163" cy="108" r="4"
                            fill="#9d70ef" opacity=".7"/>

                </g>

                <rect x="104" y="146" width="32" height="16"
                      rx="7" fill="url(#purple-${id})"/>

                <g class="sz-torso">

                    <path d="M78 157 Q120 145 162 157
                             L174 224 Q120 248 66 224 Z"
                          fill="url(#body-${id})"
                          stroke="#7655a5" stroke-width="3"/>

                    <ellipse cx="100" cy="174" rx="27" ry="10"
                             fill="white" opacity=".35"/>

                    <circle cx="79" cy="169" r="5" fill="#a879ff"/>
                    <circle cx="161" cy="169" r="5" fill="#a879ff"/>

                    <rect x="92" y="175" width="56" height="43"
                          rx="13" fill="url(#purple-${id})"/>

                    <path d="M105 188 H111 L115 202 H136 L141 190 H113"
                          fill="none" stroke="white"
                          stroke-width="3"
                          stroke-linejoin="round"/>

                    <circle cx="119" cy="209" r="2.5" fill="white"/>
                    <circle cx="133" cy="209" r="2.5" fill="white"/>

                </g>

                <g class="sz-arm sz-left-arm">
                    <path d="M77 169 Q55 174 46 203"
                          fill="none" stroke="url(#purple-${id})"
                          stroke-width="19" stroke-linecap="round"/>

                    <circle cx="43" cy="207" r="12"
                            fill="url(#body-${id})"
                            stroke="#7655a5" stroke-width="2"/>

                    <path d="M37 198 L30 186 M42 196 L40 181 M48 199 L53 187"
                          stroke="#7655a5" stroke-width="5"
                          stroke-linecap="round"/>
                </g>

                <g class="sz-arm sz-right-arm">
                    <path d="M163 169 Q186 176 195 202"
                          fill="none" stroke="url(#purple-${id})"
                          stroke-width="19" stroke-linecap="round"/>

                    <circle cx="197" cy="207" r="12"
                            fill="url(#body-${id})"
                            stroke="#7655a5" stroke-width="2"/>

                    <path d="M191 207 L202 207"
                          stroke="#7655a5" stroke-width="3"
                          stroke-linecap="round"/>
                </g>

                <g class="sz-leg">
                    <path d="M96 226 L88 257"
                          stroke="url(#purple-${id})"
                          stroke-width="20" stroke-linecap="round"/>

                    <ellipse cx="79" cy="264" rx="25" ry="12"
                             fill="url(#purple-${id})"
                             stroke="#4d239c" stroke-width="2"/>

                    <path d="M62 265 H94"
                          stroke="white" stroke-width="3"
                          stroke-linecap="round"/>
                </g>

                <g class="sz-leg">
                    <path d="M144 226 L152 257"
                          stroke="url(#purple-${id})"
                          stroke-width="20" stroke-linecap="round"/>

                    <ellipse cx="161" cy="264" rx="25" ry="12"
                             fill="url(#purple-${id})"
                             stroke="#4d239c" stroke-width="2"/>

                    <path d="M146 265 H177"
                          stroke="white" stroke-width="3"
                          stroke-linecap="round"/>
                </g>

            </g>
        </svg>`;
    }


    // =========================================
    // STYLES
    // =========================================

    const style = document.createElement("style");

    style.textContent = `

    #shopzone-ai-button {
        position: fixed;
        right: 18px;
        bottom: 12px;
        width: 135px;
        height: 165px;
        padding: 0;
        border: none;
        background: transparent;
        cursor: pointer;
        z-index: 9999;
        filter: drop-shadow(0 8px 12px rgba(56,36,92,.25));
        animation: szFloat 4s ease-in-out infinite;
        transition: filter .3s ease;
    }

    #shopzone-ai-button:hover {
        filter: drop-shadow(0 12px 18px rgba(56,36,92,.35));
    }

    #shopzone-ai-button .sz-robot {
        width: 100%;
        height: 100%;
        overflow: visible;
    }

    @keyframes szFloat {
        0%,100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
    }

    .sz-robot-body {
        transform-box: view-box;
        transform-origin: 120px 150px;
        animation: szBodyMove 5s ease-in-out infinite;
    }

    @keyframes szBodyMove {
        0%,100% { transform: rotate(0deg); }
        50% { transform: rotate(.8deg); }
    }

    .sz-head {
        transform-box: view-box;
        transform-origin: 120px 140px;
        animation: szHeadMove 6s ease-in-out infinite;
    }

    @keyframes szHeadMove {
        0%,100% { transform: rotate(0deg); }
        30% { transform: rotate(-1.5deg); }
        65% { transform: rotate(1.5deg); }
    }

    .sz-left-arm {
        transform-box: view-box;
        transform-origin: 77px 169px;
        animation: szWave 7s ease-in-out infinite;
    }

    @keyframes szWave {
        0%,72%,100% { transform: rotate(0deg); }
        76% { transform: rotate(-12deg); }
        80% { transform: rotate(-30deg); }
        84% { transform: rotate(-12deg); }
        88% { transform: rotate(-25deg); }
        92% { transform: rotate(0deg); }
    }

    .sz-eyes {
        transform-box: view-box;
        transform-origin: center;
        animation: szBlink 5s ease-in-out infinite;
    }

    @keyframes szBlink {
        0%,93%,100% { transform: scaleY(1); }
        95% { transform: scaleY(.08); }
    }

    #shopzone-ai-window {
        display: none;
        position: fixed;
        right: 25px;
        bottom: 150px;
        width: 365px;
        height: 490px;
        background: #fff;
        border: 1px solid #ded3f2;
        border-radius: 20px;
        overflow: hidden;
        z-index: 10000;
        flex-direction: column;
        box-shadow: 0 15px 45px rgba(56,36,92,.22);
        font-family: Arial, sans-serif;
        animation: szChatOpen .3s ease;
    }

    @keyframes szChatOpen {
        from { opacity: 0; transform: translateY(15px) scale(.97); }
        to { opacity: 1; transform: translateY(0) scale(1); }
    }

    #shopzone-ai-header {
        background: linear-gradient(120deg,#38245C,#63419b);
        color: white;
        padding: 12px 15px;
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 75px;
    }

    #shopzone-ai-header .sz-robot {
        width: 48px;
        height: 60px;
        flex-shrink: 0;
    }

    #shopzone-ai-close {
        margin-left: auto;
        border: none;
        background: transparent;
        color: white;
        font-size: 26px;
        cursor: pointer;
    }

    #shopzone-ai-messages {
        flex: 1;
        overflow-y: auto;
        padding: 15px;
        background: #F5F0FC;
    }

    .shopzone-ai-welcome {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 15px;
    }

    .shopzone-ai-welcome .sz-robot {
        width: 95px;
        flex-shrink: 0;
    }

    .shopzone-ai-message {
        padding: 11px 14px;
        border-radius: 14px;
        margin-bottom: 12px;
        max-width: 85%;
        font-size: 13px;
        line-height: 1.6;
        overflow-wrap: anywhere;
        white-space: pre-line;
    }

    .shopzone-ai-bot {
        background: white;
        color: #38245C;
        border: 1px solid #e8def6;
        border-bottom-left-radius: 4px;
    }

    .shopzone-ai-user {
        background: #38245C;
        color: white;
        margin-left: auto;
        border-bottom-right-radius: 4px;
    }

    .shopzone-ai-typing {
        color: #7655a5;
        font-style: italic;
    }

    /* PRODUCT CARDS */

    .sz-product-card {
        background: #ffffff;
        border: 1px solid #e5dcf2;
        border-radius: 13px;
        padding: 13px;
        margin: 10px 0 14px;
        box-shadow: 0 3px 10px rgba(56,36,92,.06);
    }

    .sz-product-top {
        display: flex;
        align-items: center;
        gap: 11px;
    }

    .sz-product-icon {
        width: 55px;
        height: 55px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
        background: #F0E9FC;
        color: #6845a1;
        font-size: 25px;
    }

    .sz-product-info {
        min-width: 0;
    }

    .sz-product-name {
        color: #38245C;
        font-size: 13px;
        font-weight: 700;
        margin-bottom: 5px;
        overflow-wrap: anywhere;
    }

    .sz-product-category {
        color: #8877a1;
        font-size: 11px;
    }

    .sz-product-price {
        color: #38245C;
        font-size: 17px;
        font-weight: 700;
        margin-top: 12px;
    }

    .sz-product-stock {
        color: #23834e;
        font-size: 11px;
        margin-top: 4px;
    }

    .sz-product-view {
        width: 100%;
        margin-top: 12px;
        padding: 10px;
        background: #38245C;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-size: 12px;
        font-weight: 600;
    }

    .sz-product-view:hover {
        background: #7655A5;
    }

    .sz-product-view:disabled {
        opacity: .6;
        cursor: not-allowed;
    }

    .sz-product-details {
        margin-top: 10px;
        padding: 10px;
        background: #F5F0FC;
        border-radius: 8px;
        color: #51416a;
        font-size: 12px;
        line-height: 1.6;
        overflow-wrap: anywhere;
    }

    #shopzone-ai-form {
        display: flex;
        gap: 8px;
        padding: 12px;
        border-top: 1px solid #eee;
        background: white;
    }

    #shopzone-ai-input {
        flex: 1;
        min-width: 0;
        padding: 12px;
        border: 1px solid #d9cbed;
        border-radius: 10px;
        outline: none;
        font-size: 13px;
    }

    #shopzone-ai-input:focus {
        border-color: #7655A5;
        box-shadow: 0 0 0 3px rgba(118,85,165,.1);
    }

    #shopzone-ai-send {
        border: none;
        background: #38245C;
        color: white;
        padding: 0 17px;
        border-radius: 10px;
        cursor: pointer;
        transition: background .2s ease;
    }

    #shopzone-ai-send:hover {
        background: #7655A5;
    }

    #shopzone-ai-send:disabled {
        opacity: .6;
        cursor: not-allowed;
    }

    @media(max-width:480px) {

        #shopzone-ai-button {
            width: 105px;
            height: 135px;
            right: 8px;
            bottom: 8px;
        }

        #shopzone-ai-window {
            right: 10px;
            bottom: 125px;
            width: calc(100% - 20px);
            height: 70vh;
        }
    }

    @media(prefers-reduced-motion:reduce) {

        #shopzone-ai-button,
        .sz-robot-body,
        .sz-head,
        .sz-left-arm,
        .sz-eyes {
            animation: none !important;
        }
    }

    `;

    document.head.appendChild(style);


    // =========================================
    // CREATE ROBOT BUTTON
    // =========================================

    const button = document.createElement("button");

    button.id = "shopzone-ai-button";
    button.type = "button";
    button.title = "ShopZone AI Assistant";
    button.setAttribute("aria-label", "Open ShopZone AI Assistant");
    button.innerHTML = createRobot("floating");


    // =========================================
    // CREATE CHAT WINDOW
    // =========================================

    const chat = document.createElement("section");

    chat.id = "shopzone-ai-window";

    chat.innerHTML = `
        <div id="shopzone-ai-header">

            ${createRobot("header")}

            <div>
                <strong>ShopZone AI Assistant</strong>

                <div style="font-size:11px;margin-top:5px;">
                    <span style="color:#9effc1;">●</span>
                    Online • Shopping Support
                </div>
            </div>

            <button id="shopzone-ai-close"
                    type="button"
                    aria-label="Close chat">
                &times;
            </button>

        </div>

        <div id="shopzone-ai-messages">

            <div class="shopzone-ai-welcome">

                ${createRobot("welcome")}

                <div class="shopzone-ai-message shopzone-ai-bot">
                    Welcome to ShopZone! 👋

                    Need help finding something?
                    I'm here to help you!
                </div>

            </div>

        </div>

        <form id="shopzone-ai-form">

            <input
                id="shopzone-ai-input"
                type="text"
                placeholder="Ask me about products..."
                aria-label="Your message"
                autocomplete="off"
                maxlength="500"
                required
            >

            <button id="shopzone-ai-send" type="submit">
                Send
            </button>

        </form>
    `;

    document.body.appendChild(button);
    document.body.appendChild(chat);


    // =========================================
    // ELEMENTS
    // =========================================

    const messages = document.getElementById("shopzone-ai-messages");
    const input = document.getElementById("shopzone-ai-input");
    const closeButton = document.getElementById("shopzone-ai-close");
    const form = document.getElementById("shopzone-ai-form");
    const sendButton = document.getElementById("shopzone-ai-send");


    // =========================================
    // HELPER: ADD CHAT MESSAGE
    // =========================================

    function addMessage(text, type) {

        const message = document.createElement("div");

        message.className = `shopzone-ai-message shopzone-ai-${type}`;

        message.textContent = text;

        messages.appendChild(message);

        messages.scrollTop = messages.scrollHeight;

        return message;
    }


    // =========================================
    // OPEN CHAT
    // =========================================

    button.addEventListener("click", () => {

        chat.style.display = "flex";
        button.style.display = "none";

        input.focus();

    });


    // =========================================
    // CLOSE CHAT
    // =========================================

    closeButton.addEventListener("click", () => {

        chat.style.display = "none";
        button.style.display = "block";

    });


    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" && chat.style.display === "flex") {

            chat.style.display = "none";
            button.style.display = "block";

        }

    });


    // =========================================
    // CONNECT WITH BACKEND API
    // =========================================

    async function getAssistantReply(question) {

        const response = await fetch(
            "http://localhost:5000/api/ai/chat",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    message: question
                })
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {

            throw new Error(
                data.reply ||
                data.message ||
                "Unable to get a response. Please try again."
            );

        }

        return data;

    }


    // =========================================
    // SHOW PRODUCT CARDS
    // =========================================

    function showProductCards(products) {

        if (!Array.isArray(products) || products.length === 0) {
            return;
        }

        
products.forEach((product) => {

    const card = document.createElement("div");
    card.className = "sz-product-card";

    // PRODUCT TOP SECTION
    const top = document.createElement("div");
    top.className = "sz-product-top";

    const icon = document.createElement("div");
    icon.className = "sz-product-icon";
    icon.textContent = "🛍️";

    const info = document.createElement("div");
    info.className = "sz-product-info";

    const name = document.createElement("div");
    name.className = "sz-product-name";
    name.textContent = product.product_name || "ShopZone Product";

    const category = document.createElement("div");
    category.className = "sz-product-category";
    category.textContent = product.category || "General";

    info.appendChild(name);
    info.appendChild(category);

    top.appendChild(icon);
    top.appendChild(info);

    // PRODUCT PRICE
    const price = document.createElement("div");
    price.className = "sz-product-price";

    const numericPrice = Number(product.price);

    price.textContent = Number.isFinite(numericPrice)
        ? new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(numericPrice)
        : "Price unavailable";

    // PRODUCT STOCK
    const stock = document.createElement("div");
    stock.className = "sz-product-stock";

    stock.textContent = `In Stock: ${Number(product.stock) || 0}`;

    // CUSTOMER INSIGHTS
    const insights = document.createElement("div");
    insights.className = "sz-product-insights";

    const rating = document.createElement("div");
    rating.className = "sz-product-rating";

    const hasRating =
        product.average_rating !== null &&
        product.average_rating !== undefined &&
        Number.isFinite(Number(product.average_rating)) &&
        Number(product.total_reviews) > 0;

    rating.textContent = hasRating
        ? `★ ${Number(product.average_rating).toFixed(1)} / 5 (${Number(product.total_reviews)} reviews)`
        : "Not rated yet";

    const sales = document.createElement("div");
    sales.className = "sz-product-sales";

    const unitsSold = Number(product.units_sold) || 0;

    sales.textContent = `${unitsSold} units sold`;

    insights.appendChild(rating);
    insights.appendChild(sales);

    // RECOMMENDATION REASON
    const reason = document.createElement("div");
    reason.className = "sz-product-reason";

    if (hasRating && unitsSold > 0) {
        reason.textContent =
            "Recommended based on customer ratings and sales.";
    } else if (hasRating) {
        reason.textContent =
            "Recommended based on available customer ratings.";
    } else if (unitsSold > 0) {
        reason.textContent =
            "Recommended based on recorded sales.";
    } else {
        reason.textContent =
            "New or not yet reviewed product.";
    }

    // VIEW DETAILS BUTTON
    const viewButton = document.createElement("button");

    viewButton.className = "sz-product-view";
    viewButton.type = "button";
    viewButton.textContent = "View Product Details";

    // DETAILS CONTAINER
    const details = document.createElement("div");

    details.className = "sz-product-details";
    details.hidden = true;

    // VIEW PRODUCT DETAILS
    viewButton.addEventListener("click", async () => {

        if (!details.hidden) {
            details.hidden = true;
            viewButton.textContent = "View Product Details";
            return;
        }

        details.hidden = false;
        viewButton.disabled = true;
        viewButton.textContent = "Loading...";

        details.textContent = "Loading product details...";

        try {

            const response = await fetch(
                "http://localhost:5000/api/products/" +
                encodeURIComponent(product.product_id)
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error("Product details unavailable.");
            }

            const actualProduct = result.product || result;

            details.textContent =
                actualProduct.description ||
                "No additional description available.";

            viewButton.textContent = "Hide Details";

        } catch (error) {

            console.error("Product Details Error:", error);

            details.textContent =
                "Unable to load product details. Please try again.";

            viewButton.textContent = "Try Again";

        } finally {

            viewButton.disabled = false;
            messages.scrollTop = messages.scrollHeight;

        }

    });

    // ADD ALL ELEMENTS
    card.appendChild(top);
    card.appendChild(price);
    card.appendChild(stock);
    card.appendChild(insights);
    card.appendChild(reason);
    card.appendChild(viewButton);
    card.appendChild(details);

    messages.appendChild(card);

});

messages.scrollTop = messages.scrollHeight;
}

            


    // =========================================
    // SEND MESSAGE
    // =========================================

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        const question = input.value.trim();

        if (!question || sendButton.disabled) return;

        // Display user question
        addMessage(question, "user");

        input.value = "";

        // Loading message
        const typingMessage = addMessage(
            "Searching ShopZone products...",
            "bot shopzone-ai-typing"
        );

        sendButton.disabled = true;
        sendButton.textContent = "Wait";

        try {

            // Backend request
            const data = await getAssistantReply(question);

            // Remove loading message
            typingMessage.remove();

            // Display assistant response
            addMessage(
                data.reply || "Here are your results.",
                "bot"
            );

            // Display product cards
            if (Array.isArray(data.products) && data.products.length > 0) {

                showProductCards(data.products);

            }

        } catch (error) {

            console.error("ShopZone Assistant Error:", error);

            typingMessage.remove();

            addMessage(
                "Sorry! I couldn't connect to ShopZone right now. Please check whether the backend server is running and try again.",
                "bot"
            );

        } finally {

            sendButton.disabled = false;
            sendButton.textContent = "Send";

            input.focus();

            messages.scrollTop = messages.scrollHeight;

        }

    });

});
