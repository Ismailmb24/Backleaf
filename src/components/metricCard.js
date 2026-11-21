import { createIcons, icons } from "lucide";

const template = document.createElement("template");
template.innerHTML = `
    <style>
        :host {
            width: 100%;
        }
            
        .metric-card {
            background-color: #fff;
            border-radius: 20px;
            box-shadow: 0px 0px 2px grey;
            padding: 16px;
            display: flex;
            flex-direction: column;
        }
        
        .metric-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .metric-title {
            font-size: 16px;
            font-weight: bold;
        }
        
        .metric-icon-wrapper {
            width: 34px;
            height: 34px;
            padding: 5px;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background-color: #F3F3F3; /* Tailwind's gray-200 */
        }
        
        .metric-value {
            font-size: 36px;
            font-weight: bold;
            margin-top: 10px;
        }
        
        .metric-label {
            font-size: 16px;
            color: #6b7280; /* Tailwind's gray-500 */
        }
    </style>
    <div class="metric-card">
        <div class="metric-header">
            <h3 class="metric-title"></h3>
            <div class="metric-icon-wrapper">
                <i class="metric-icon" data-lucide></i>
            </div>
        </div>
        <div class="metric-info">
            <div class="metric-value"></div>
            <div class="metric-label"></div>
        </div>
    </div>
`;

export class MetricCard extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: "open" });
        this.shadowRoot.append(template.content.cloneNode(true));

        this.cardElement = this.shadowRoot.querySelector(".metric-card");
        this.titleElement = this.shadowRoot.querySelector(".metric-title");
        this.iconElement = this.shadowRoot.querySelector(".metric-icon");
        this.valueElement = this.shadowRoot.querySelector(".metric-value");
        this.labelElement = this.shadowRoot.querySelector(".metric-label");
    }

    static get observedAttributes() {
        return ["card-title", "icon", "value", "label", "icon-color", "variant"];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            this.render();
        }
    }

    connectedCallback() {
        this.render();
    }

    render() {
        if (this.getAttribute("variant") === "dark") {
            this.cardElement.style.backgroundColor = "#06203B";
            this.titleElement.style.color = "#fff";
            this.valueElement.style.color = "#fff";
            this.labelElement.style.color = "#fff";
        }
        this.titleElement.textContent = this.getAttribute("card-title") || "";
        this.iconElement.setAttribute("data-lucide", this.getAttribute("icon") || "home");
        this.iconElement.style.color = this.getAttribute("icon-color") || "#000";
        createIcons({
            root: this.shadowRoot,
            icons,
        })

        this.valueElement.textContent = this.getAttribute("value") || "";
        this.labelElement.textContent = this.getAttribute("label") || "";
    }
}

customElements.define("metric-card", MetricCard);