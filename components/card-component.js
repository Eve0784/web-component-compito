class CardComponent extends HTMLElement {

    static observedAttributes = ["card-title", "card-image", "card-summary"];

    constructor(){
        super();
        this.shadow = this.attachShadow({ mode: 'open' });
    }

    connectedCallback(){

    }

    attributeChangedCallback(name, oldValue, newValue) {
        this.shadow.innerHTML = '';
        const style = document.createElement('style');
        style.textContent = `
            .card {
                background-color: white;
                border: 1px solid #ccc;
                border-radius: 8px;
                padding: 16px;
                max-width: 300px;
                font-family: Arial, sans-serif;
                min-width: 300px;
                height: 650px;
                display:flex;
                flex-direction: column;
                align-self: center;
                align-items:center;
                box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
                
            }
            .card img {
                max-width: 100%;
                border-radius: 4px;
                box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
                
            }
            .card h2 {
                margin: 12px 0 8px 0;
                font-size: 1em;
                text-align:center;
            }
            .card p {
                font-size: 14px;
                color: #555;
                text-align: justify;
            } 
        `;
        this.shadow.appendChild(style);
        this.shadow.innerHTML += `
        <div class="card">
            <img src="${this.getAttribute('card-image')}" alt="Card Image">
            <h2>${this.getAttribute('card-title')}</h2>
            <p>${this.getAttribute('card-summary')}</p>
        </div>
        `;
    }

}

customElements.define('custom-card', CardComponent);

