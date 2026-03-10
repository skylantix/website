(function () {
    "use strict";

    var STORAGE_KEY = "skylantix.marketingAgent.state.v1";
    var STATE_TTL_MS = 30 * 60 * 1000;
    var MAX_STORED_MESSAGES = 24;
    var MAX_MESSAGE_LENGTH = 2000;

    var root = document.getElementById("marketing-agent-root");

    if (!root) {
        return;
    }

    var launcher = document.getElementById("marketing-agent-launcher");
    var panel = document.getElementById("marketing-agent-panel");
    var closeButton = document.getElementById("marketing-agent-close");
    var messages = document.getElementById("marketing-agent-messages");
    var welcome = document.getElementById("marketing-agent-welcome");
    var fallback = document.getElementById("marketing-agent-fallback");
    var form = document.getElementById("marketing-agent-form");
    var input = document.getElementById("marketing-agent-input");
    var sendButton = document.getElementById("marketing-agent-send");
    var suggestionButtons = root.querySelectorAll("[data-suggestion]");

    if (!launcher || !panel || !messages || !form || !input || !sendButton) {
        return;
    }

    var config = window.marketingAgentConfig || {};

    var state = loadState();
    var isStreaming = false;
    var currentAssistantBubble = null;
    var currentAssistantMarkdown = "";
    var currentStatus = null;

    function loadState() {
        try {
            var saved = sessionStorage.getItem(STORAGE_KEY);
            if (!saved) {
                return { isOpen: false, sessionId: null, messages: [] };
            }
            var parsed = JSON.parse(saved);
            var lastUpdatedAt = Number(parsed.lastUpdatedAt || 0);

            if (lastUpdatedAt && Date.now() - lastUpdatedAt > STATE_TTL_MS) {
                sessionStorage.removeItem(STORAGE_KEY);
                return { isOpen: false, sessionId: null, messages: [] };
            }

            return {
                isOpen: Boolean(parsed.isOpen),
                sessionId: parsed.sessionId || null,
                messages: Array.isArray(parsed.messages) ? parsed.messages.slice(0, MAX_STORED_MESSAGES) : [],
                lastUpdatedAt: lastUpdatedAt || Date.now(),
            };
        } catch (error) {
            return { isOpen: false, sessionId: null, messages: [] };
        }
    }

    function saveState() {
        try {
            state.lastUpdatedAt = Date.now();
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (error) {
            return;
        }
    }

    function autoResize() {
        input.style.height = "auto";
        input.style.overflowY = "hidden";

        var maxHeight = 144;

        if (input.scrollHeight > maxHeight) {
            input.style.height = maxHeight + "px";
            input.style.overflowY = "auto";
            return;
        }

        input.style.height = input.scrollHeight + "px";
    }

    function setOpen(open) {
        state.isOpen = open;
        saveState();

        root.dataset.open = open ? "true" : "false";
        launcher.setAttribute("aria-expanded", open ? "true" : "false");
        panel.setAttribute("aria-hidden", open ? "false" : "true");

        if (open) {
            panel.hidden = false;
            window.requestAnimationFrame(function () {
                scrollToBottom();
                input.focus();
            });
            return;
        }

        panel.hidden = true;
    }

    function scrollToBottom() {
        messages.scrollTop = messages.scrollHeight;
    }

    function hideWelcome() {
        if (welcome) {
            welcome.hidden = true;
        }
    }

    function updateWelcomeVisibility() {
        if (!welcome) {
            return;
        }
        welcome.hidden = state.messages.length > 0;
    }

    function setFallbackVisible(visible) {
        if (!fallback) {
            return;
        }
        fallback.hidden = !visible;
    }

    function setStreaming(value) {
        isStreaming = value;
        input.disabled = value;
        sendButton.disabled = value;

        if (!value) {
            input.focus();
        }
    }

    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function sanitizeUrl(url) {
        if (!url) {
            return "";
        }

        var trimmed = String(url).trim();

        if (
            trimmed.charAt(0) === "/" ||
            trimmed.indexOf("./") === 0 ||
            trimmed.indexOf("../") === 0 ||
            trimmed.indexOf("#") === 0
        ) {
            return trimmed;
        }

        try {
            var parsed = new URL(trimmed, window.location.origin);
            var protocol = parsed.protocol.toLowerCase();

            if (
                protocol === "http:" ||
                protocol === "https:" ||
                protocol === "mailto:" ||
                protocol === "tel:"
            ) {
                return parsed.href;
            }
        } catch (error) {
            return "";
        }

        return "";
    }

    function sanitizeRenderedHtml(html) {
        var template = document.createElement("template");
        template.innerHTML = html;

        var allowedTags = {
            A: true,
            BLOCKQUOTE: true,
            BR: true,
            CODE: true,
            EM: true,
            H1: true,
            H2: true,
            H3: true,
            H4: true,
            HR: true,
            LI: true,
            OL: true,
            P: true,
            PRE: true,
            STRONG: true,
            TABLE: true,
            TBODY: true,
            TD: true,
            TH: true,
            THEAD: true,
            TR: true,
            UL: true,
        };

        function sanitizeNode(node) {
            var child = node.firstChild;

            while (child) {
                var next = child.nextSibling;

                if (child.nodeType === Node.ELEMENT_NODE) {
                    if (!allowedTags[child.tagName]) {
                        if (child.childNodes.length) {
                            while (child.firstChild) {
                                node.insertBefore(child.firstChild, child);
                            }
                        }
                        node.removeChild(child);
                        child = next;
                        continue;
                    }

                    if (child.tagName === "A") {
                        var rawHref = child.getAttribute("href");
                        var safeHref = sanitizeUrl(rawHref);

                        Array.prototype.slice.call(child.attributes).forEach(function (attr) {
                            child.removeAttribute(attr.name);
                        });

                        if (safeHref) {
                            child.setAttribute("href", safeHref);
                            if (safeHref.indexOf("http://") === 0 || safeHref.indexOf("https://") === 0) {
                                child.setAttribute("target", "_blank");
                                child.setAttribute("rel", "noopener noreferrer");
                            }
                        } else {
                            child.removeAttribute("href");
                        }
                    } else {
                        Array.prototype.slice.call(child.attributes).forEach(function (attr) {
                            child.removeAttribute(attr.name);
                        });
                    }

                    sanitizeNode(child);
                } else if (child.nodeType === Node.COMMENT_NODE) {
                    node.removeChild(child);
                }

                child = next;
            }
        }

        sanitizeNode(template.content);

        return template.innerHTML;
    }

    function parsePipeRow(line) {
        var trimmed = String(line || "").trim();
        if (trimmed.charAt(0) === "|") {
            trimmed = trimmed.slice(1);
        }
        if (trimmed.charAt(trimmed.length - 1) === "|") {
            trimmed = trimmed.slice(0, -1);
        }
        return trimmed.split("|").map(function (cell) {
            return cell.trim();
        });
    }

    function isMarkdownSeparatorLine(line) {
        var cells = parsePipeRow(line);
        if (!cells.length) {
            return false;
        }
        return cells.every(function (cell) {
            return /^:?-{3,}:?$/.test(cell);
        });
    }

    function looksLikePipeTableRow(line) {
        var trimmed = String(line || "").trim();
        if (!trimmed || trimmed.indexOf("|") === -1) {
            return false;
        }
        if (/^[:|\-\s]+$/.test(trimmed)) {
            return true;
        }
        return parsePipeRow(trimmed).length >= 2;
    }

    function normalizePipeTableBlock(lines) {
        if (lines.length < 2) {
            return lines.join("\n");
        }

        if (isMarkdownSeparatorLine(lines[1])) {
            return lines.join("\n");
        }

        var headerCells = parsePipeRow(lines[0]);
        if (headerCells.length < 2) {
            return lines.join("\n");
        }

        var columnCount = headerCells.length;
        var normalized = [
            headerCells.join(" | "),
            new Array(columnCount).fill("---").join(" | "),
        ];

        lines.slice(1).forEach(function (line) {
            var cells = parsePipeRow(line);
            while (cells.length < columnCount) {
                cells.push("");
            }
            normalized.push(cells.slice(0, columnCount).join(" | "));
        });

        return normalized.join("\n");
    }

    function isBoxBorderLine(line) {
        return /^[\s\u2500-\u257f]+$/.test(String(line || "").trim());
    }

    function looksLikeBoxTableRow(line) {
        var trimmed = String(line || "").trim();
        return trimmed.indexOf("│") !== -1 || trimmed.indexOf("║") !== -1;
    }

    function parseBoxRow(line) {
        return String(line || "")
            .trim()
            .replace(/^[│║]\s*/, "")
            .replace(/\s*[│║]$/, "")
            .split(/[│║]/)
            .map(function (cell) {
                return cell.trim();
            });
    }

    function normalizeBoxTableBlock(lines) {
        var rows = lines.filter(function (line) {
            return looksLikeBoxTableRow(line);
        });

        if (rows.length < 2) {
            return lines.join("\n");
        }

        var headerCells = parseBoxRow(rows[0]);
        if (headerCells.length < 2) {
            return lines.join("\n");
        }

        var columnCount = headerCells.length;
        var normalized = [
            headerCells.join(" | "),
            new Array(columnCount).fill("---").join(" | "),
        ];

        rows.slice(1).forEach(function (line) {
            var cells = parseBoxRow(line);
            while (cells.length < columnCount) {
                cells.push("");
            }
            normalized.push(cells.slice(0, columnCount).join(" | "));
        });

        return normalized.join("\n");
    }

    function normalizeTableLikeMarkdown(text) {
        var lines = String(text || "").split(/\r?\n/);
        var output = [];
        var index = 0;
        var inFence = false;

        while (index < lines.length) {
            if (/^\s*(```|~~~)/.test(lines[index])) {
                inFence = !inFence;
                output.push(lines[index]);
                index += 1;
                continue;
            }

            if (inFence) {
                output.push(lines[index]);
                index += 1;
                continue;
            }

            if (looksLikePipeTableRow(lines[index])) {
                var pipeBlock = [];
                while (index < lines.length && looksLikePipeTableRow(lines[index])) {
                    pipeBlock.push(lines[index]);
                    index += 1;
                }
                output.push(normalizePipeTableBlock(pipeBlock));
                continue;
            }

            if (looksLikeBoxTableRow(lines[index]) || isBoxBorderLine(lines[index])) {
                var boxBlock = [];
                while (
                    index < lines.length &&
                    (looksLikeBoxTableRow(lines[index]) || isBoxBorderLine(lines[index]))
                ) {
                    boxBlock.push(lines[index]);
                    index += 1;
                }
                output.push(normalizeBoxTableBlock(boxBlock));
                continue;
            }

            output.push(lines[index]);
            index += 1;
        }

        return output.join("\n");
    }

    function renderMarkdown(text) {
        var source = normalizeTableLikeMarkdown(text);
        source = source.replace(/</g, "&lt;").replace(/>/g, "&gt;");

        if (typeof marked !== "undefined" && marked.parse) {
            return sanitizeRenderedHtml(
                marked.parse(source, {
                    breaks: true,
                    gfm: true,
                })
            );
        }

        return "<p>" + escapeHtml(source).replace(/\n/g, "<br>") + "</p>";
    }

    function createMessageElement(role, text) {
        var wrapper = document.createElement("div");
        wrapper.className = "marketing-agent-message marketing-agent-message--" + role;

        var bubble = document.createElement("div");
        bubble.className = "marketing-agent-message__bubble";

        if (role === "user") {
            bubble.textContent = text;
        } else {
            bubble.innerHTML = renderMarkdown(text);
        }

        wrapper.appendChild(bubble);
        messages.appendChild(wrapper);
        scrollToBottom();

        return bubble;
    }

    function createStatus(text) {
        removeStatus();

        var status = document.createElement("div");
        status.className = "marketing-agent-status";
        status.setAttribute("aria-label", text);

        var dots = document.createElement("span");
        dots.className = "marketing-agent-status__dots";
        dots.setAttribute("aria-hidden", "true");
        for (var i = 0; i < 3; i++) {
            var dot = document.createElement("span");
            dot.className = "marketing-agent-status__dot";
            dots.appendChild(dot);
        }

        status.appendChild(dots);

        messages.appendChild(status);
        currentStatus = status;
        scrollToBottom();
    }

    function updateStatus(text) {
        if (!currentStatus) {
            createStatus(text);
            return;
        }

        currentStatus.setAttribute("aria-label", text);
        scrollToBottom();
    }

    function removeStatus() {
        if (currentStatus && currentStatus.parentNode) {
            currentStatus.parentNode.removeChild(currentStatus);
        }
        currentStatus = null;
    }

    function appendStoredMessage(role, text) {
        state.messages.push({ role: role, text: text });
        if (state.messages.length > MAX_STORED_MESSAGES) {
            state.messages = state.messages.slice(state.messages.length - MAX_STORED_MESSAGES);
        }
        saveState();
    }

    function addPersistedMessage(role, text) {
        hideWelcome();
        createMessageElement(role, text);
        appendStoredMessage(role, text);
    }

    function maybeAddSystemMessage(text) {
        var last = state.messages[state.messages.length - 1];
        if (last && last.role === "system" && last.text === text) {
            return;
        }
        addPersistedMessage("system", text);
    }

    function renderStoredMessages() {
        state.messages.forEach(function (entry) {
            if (!entry || !entry.role || typeof entry.text !== "string") {
                return;
            }
            createMessageElement(entry.role, entry.text);
        });
        updateWelcomeVisibility();
        scrollToBottom();
    }

    function clearSession(notice) {
        state.sessionId = null;
        saveState();

        if (notice) {
            maybeAddSystemMessage(notice);
        }
    }

    function consumeEvent(event) {
        switch (event.type) {
            case "token":
                removeStatus();
                hideWelcome();
                if (!currentAssistantBubble) {
                    currentAssistantBubble = createMessageElement("assistant", "");
                }
                currentAssistantMarkdown += event.content || "";
                currentAssistantBubble.innerHTML = renderMarkdown(currentAssistantMarkdown);
                scrollToBottom();
                break;
            case "tool_call":
                updateStatus(event.tool_name ? "Working: " + event.tool_name : "Working");
                break;
            case "tool_result":
                createStatus("Finalizing answer...");
                break;
            case "done":
                removeStatus();
                if (event.session_id) {
                    state.sessionId = event.session_id;
                    saveState();
                }
                if (currentAssistantBubble && currentAssistantMarkdown) {
                    appendStoredMessage("assistant", currentAssistantMarkdown);
                }
                currentAssistantBubble = null;
                currentAssistantMarkdown = "";
                setStreaming(false);
                setFallbackVisible(false);
                break;
            case "session_expired":
                removeStatus();
                currentAssistantBubble = null;
                currentAssistantMarkdown = "";
                setStreaming(false);
                clearSession("Your previous chat session expired. Send a new message to start over.");
                break;
            case "error":
                removeStatus();
                if (currentAssistantBubble && currentAssistantMarkdown) {
                    appendStoredMessage("assistant", currentAssistantMarkdown);
                }
                currentAssistantBubble = null;
                currentAssistantMarkdown = "";
                setStreaming(false);
                if (event.content) {
                    maybeAddSystemMessage(event.content);
                }
                setFallbackVisible(true);
                break;
        }
    }

    function processStream(reader) {
        var decoder = new TextDecoder();
        var buffer = "";

        function processDataLine(line) {
            if (line.indexOf("data: ") !== 0) {
                return;
            }

            try {
                consumeEvent(JSON.parse(line.slice(6)));
            } catch (error) {
                return;
            }
        }

        function handleChunk(result) {
            if (result.done) {
                if (buffer) {
                    processDataLine(buffer);
                    buffer = "";
                }
                removeStatus();
                if (currentAssistantBubble && currentAssistantMarkdown) {
                    appendStoredMessage("assistant", currentAssistantMarkdown);
                }
                currentAssistantBubble = null;
                currentAssistantMarkdown = "";
                setStreaming(false);
                return;
            }

            buffer += decoder.decode(result.value, { stream: true });

            var lines = buffer.split(/\r?\n/);
            buffer = lines.pop() || "";

            lines.forEach(processDataLine);

            return reader.read().then(handleChunk);
        }

        return reader.read().then(handleChunk);
    }

    function hasBackendConfigured() {
        return Boolean(config.apiUrl && config.chatUrl);
    }

    function sendMessage(text) {
        var message = String(text || input.value || "").trim();

        if (!message || isStreaming) {
            return;
        }

        if (message.length > MAX_MESSAGE_LENGTH) {
            return;
        }

        if (!hasBackendConfigured()) {
            setOpen(true);
            setFallbackVisible(true);
            maybeAddSystemMessage(config.fallbackNote || "The marketing chat backend is not configured yet.");
            return;
        }

        setOpen(true);
        setFallbackVisible(false);
        input.value = "";
        autoResize();
        addPersistedMessage("user", message);
        setStreaming(true);
        createStatus("Connecting...");

        fetch(config.chatUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "text/event-stream",
            },
            body: JSON.stringify({
                message: message,
                session_id: state.sessionId,
                page_url: window.location.href,
                page_title: document.title,
                referrer: document.referrer || "",
            }),
        })
            .then(function (response) {
                if (!response.ok || !response.body) {
                    throw new Error("HTTP " + response.status);
                }

                return processStream(response.body.getReader());
            })
            .catch(function () {
                removeStatus();
                if (currentAssistantBubble && currentAssistantMarkdown) {
                    appendStoredMessage("assistant", currentAssistantMarkdown);
                }
                currentAssistantBubble = null;
                currentAssistantMarkdown = "";
                setStreaming(false);
                setFallbackVisible(true);
                maybeAddSystemMessage(
                    "The assistant is unavailable right now. You can try again or reach us by email."
                );
            });
    }

    launcher.addEventListener("click", function () {
        setOpen(!state.isOpen);
    });

    closeButton.addEventListener("click", function () {
        setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && state.isOpen) {
            setOpen(false);
        }
    });

    suggestionButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            sendMessage(button.getAttribute("data-suggestion") || button.textContent || "");
        });
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        sendMessage();
    });

    input.addEventListener("input", autoResize);

    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            sendMessage();
        }
    });

    renderStoredMessages();
    setOpen(state.isOpen);
    setFallbackVisible(false);
    autoResize();
})();
